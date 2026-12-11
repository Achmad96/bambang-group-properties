"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

export interface HtmlOverlayEntry {
  id: string;
  children: React.ReactNode;
  center?: boolean;
}

export interface HtmlOverlayStore {
  subscribe: (listener: () => void) => () => void;
  getSnapshot: () => HtmlOverlayEntry[];
  upsertEntry: (entry: HtmlOverlayEntry) => void;
  removeEntry: (id: string) => void;
  setElement: (id: string, el: HTMLDivElement | null) => void;
  getElement: (id: string) => HTMLDivElement | null;
  setPositionSyncer: (id: string, sync: (() => void) | null) => void;
}

export function createHtmlOverlayStore(): HtmlOverlayStore {
  const entries = new Map<string, HtmlOverlayEntry>();
  const elements = new Map<string, HTMLDivElement>();
  const positionSyncers = new Map<string, () => void>();
  const listeners = new Set<() => void>();
  let snapshot: HtmlOverlayEntry[] = [];

  const emit = () => {
    snapshot = Array.from(entries.values());
    listeners.forEach((listener) => listener());
  };

  return {
    subscribe(listener) {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
    getSnapshot() {
      return snapshot;
    },
    upsertEntry(entry) {
      entries.set(entry.id, entry);
      emit();
    },
    removeEntry(id) {
      if (!entries.has(id)) return;
      entries.delete(id);
      emit();
    },
    setElement(id, el) {
      if (el) {
        el.style.visibility = "hidden";
        elements.set(id, el);
        positionSyncers.get(id)?.();
      } else {
        elements.delete(id);
      }
    },
    getElement(id) {
      return elements.get(id) ?? null;
    },
    setPositionSyncer(id, sync) {
      if (sync) {
        positionSyncers.set(id, sync);
        if (elements.has(id)) {
          sync();
        }
      } else {
        positionSyncers.delete(id);
      }
    },
  };
}

export const HtmlOverlayContext = createContext<HtmlOverlayStore | null>(null);

const OUTER_STYLE: React.CSSProperties = {
  position: "absolute",
  top: 0,
  left: 0,
  transformOrigin: "0 0",
};

const INNER_STYLE_CENTER: React.CSSProperties = {
  position: "absolute",
  transform: "translate3d(-50%, -50%, 0)",
  pointerEvents: "auto",
};

const INNER_STYLE_DEFAULT: React.CSSProperties = {
  position: "absolute",
  transform: "none",
  pointerEvents: "auto",
};

function HtmlOverlayItem({
  entry,
  store,
}: {
  entry: HtmlOverlayEntry;
  store: HtmlOverlayStore;
}) {
  const setRef = useCallback(
    (node: HTMLDivElement | null) => {
      store.setElement(entry.id, node);
    },
    [store, entry.id]
  );

  return (
    <div ref={setRef} style={OUTER_STYLE}>
      <div style={entry.center ? INNER_STYLE_CENTER : INNER_STYLE_DEFAULT}>
        {entry.children}
      </div>
    </div>
  );
}

/**
 * Renders 3D-anchored HTML labels in the main React DOM tree rather than
 * spawning nested ReactDOM.createRoot() instances inside the R3F reconciler.
 * This avoids React 19 synchronous root unmount warnings and Node.removeChild
 * race conditions during floor/view switches and StrictMode double-mounts.
 */
export function HtmlOverlayLayer({ store }: { store: HtmlOverlayStore }) {
  const entries = useSyncExternalStore(
    store.subscribe,
    store.getSnapshot,
    store.getSnapshot
  );

  return (
    <div className="pointer-events-none absolute inset-0 z-[5] overflow-hidden">
      {entries.map((entry) => (
        <HtmlOverlayItem key={entry.id} entry={entry} store={store} />
      ))}
    </div>
  );
}

const v1 = new THREE.Vector3();
const v2 = new THREE.Vector3();
const v3 = new THREE.Vector3();

function calculateScreenPosition(
  object: THREE.Object3D,
  camera: THREE.Camera,
  size: { width: number; height: number }
): [number, number] {
  v1.setFromMatrixPosition(object.matrixWorld);
  v1.project(camera);
  const widthHalf = size.width / 2;
  const heightHalf = size.height / 2;
  return [v1.x * widthHalf + widthHalf, -(v1.y * heightHalf) + heightHalf];
}

function isBehindCamera(object: THREE.Object3D, camera: THREE.Camera): boolean {
  const objectPos = v1.setFromMatrixPosition(object.matrixWorld);
  const cameraPos = v2.setFromMatrixPosition(camera.matrixWorld);
  const deltaCamObj = objectPos.sub(cameraPos);
  const camDir = camera.getWorldDirection(v3);
  return deltaCamObj.angleTo(camDir) > Math.PI / 2;
}

function computeObjectScale(
  object: THREE.Object3D,
  camera: THREE.Camera
): number {
  if (camera instanceof THREE.OrthographicCamera) {
    return camera.zoom;
  }
  if (camera instanceof THREE.PerspectiveCamera) {
    const objectPos = v1.setFromMatrixPosition(object.matrixWorld);
    const cameraPos = v2.setFromMatrixPosition(camera.matrixWorld);
    const vFOV = (camera.fov * Math.PI) / 180;
    const dist = objectPos.distanceTo(cameraPos);
    const scaleFOV = 2 * Math.tan(vFOV / 2) * dist;
    return scaleFOV > 0 ? 1 / scaleFOV : 1;
  }
  return 1;
}

function computeZIndex(
  object: THREE.Object3D,
  camera: THREE.Camera,
  zIndexRange: [number, number]
): number | undefined {
  if (
    camera instanceof THREE.PerspectiveCamera ||
    camera instanceof THREE.OrthographicCamera
  ) {
    const objectPos = v1.setFromMatrixPosition(object.matrixWorld);
    const cameraPos = v2.setFromMatrixPosition(camera.matrixWorld);
    const dist = objectPos.distanceTo(cameraPos);
    const range = camera.far - camera.near;
    if (range === 0) return zIndexRange[0];
    const a = (zIndexRange[1] - zIndexRange[0]) / range;
    const b = zIndexRange[1] - a * camera.far;
    return Math.round(a * dist + b);
  }
  return undefined;
}

export interface SceneHtmlProps {
  position?: [number, number, number];
  center?: boolean;
  distanceFactor?: number;
  zIndexRange?: [number, number];
  eps?: number;
  children?: React.ReactNode;
}

let nextOverlayId = 0;

export function SceneHtml({
  position = [0, 0, 0],
  center = false,
  distanceFactor,
  zIndexRange = [20, 0],
  eps = 0.001,
  children,
}: SceneHtmlProps) {
  const store = useContext(HtmlOverlayContext);
  const [id] = useState(() => `scene-html-${++nextOverlayId}`);
  const groupRef = useRef<THREE.Group>(null);
  const { camera, size } = useThree();

  const lastStateRef = useRef<{
    x: number;
    y: number;
    scale: number;
    zIndex: number | undefined;
    visible: boolean;
    initialized: boolean;
  }>({
    x: 0,
    y: 0,
    scale: 1,
    zIndex: undefined,
    visible: false,
    initialized: false,
  });

  const latestRef = useRef({
    camera,
    size,
    distanceFactor,
    zIndexRange,
    eps,
  });
  latestRef.current = { camera, size, distanceFactor, zIndexRange, eps };

  const syncPosition = useCallback(
    (force = false) => {
      if (!store || !groupRef.current) return;
      const el = store.getElement(id);
      if (!el) return;

      const {
        camera: cam,
        size: sz,
        distanceFactor: df,
        zIndexRange: zRange,
        eps: threshold,
      } = latestRef.current;

      cam.updateMatrixWorld();
      groupRef.current.updateWorldMatrix(true, false);

      const [x, y] = calculateScreenPosition(groupRef.current, cam, sz);
      const scale =
        df === undefined ? 1 : computeObjectScale(groupRef.current, cam) * df;
      const visible = !isBehindCamera(groupRef.current, cam);
      const zIndex = computeZIndex(groupRef.current, cam, zRange);

      const prev = lastStateRef.current;
      const changed =
        force ||
        !prev.initialized ||
        Math.abs(prev.x - x) > threshold ||
        Math.abs(prev.y - y) > threshold ||
        Math.abs(prev.scale - scale) > threshold ||
        prev.visible !== visible ||
        prev.zIndex !== zIndex;

      if (!changed) return;

      el.style.display = visible ? "block" : "none";
      if (zIndex !== undefined) {
        el.style.zIndex = `${zIndex}`;
      }
      el.style.transform = `translate3d(${x}px,${y}px,0) scale(${scale})`;
      el.style.visibility = "visible";

      prev.x = x;
      prev.y = y;
      prev.scale = scale;
      prev.zIndex = zIndex;
      prev.visible = visible;
      prev.initialized = true;
    },
    [store, id]
  );

  useLayoutEffect(() => {
    if (!store) return;
    lastStateRef.current.initialized = false;
    store.setPositionSyncer(id, () => syncPosition(true));
    return () => {
      store.setPositionSyncer(id, null);
      const el = store.getElement(id);
      if (el) {
        el.style.display = "none";
      }
    };
  }, [store, id, syncPosition]);

  useEffect(() => {
    if (!store) return;
    store.upsertEntry({ id, children, center });
  }, [store, id, children, center]);

  useEffect(() => {
    if (!store) return;
    return () => {
      store.removeEntry(id);
    };
  }, [store, id]);

  useFrame(() => {
    syncPosition(false);
  });

  return <group ref={groupRef} position={position} />;
}
