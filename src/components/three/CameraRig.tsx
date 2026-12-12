"use client";

import React, { useEffect, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import type { Property, RoomSpec } from "@/types/property";
import type { FloorFilter, ViewMode } from "./BuildingScene";

interface CameraRigProps {
  property: Property;
  viewMode: ViewMode;
  visibleFloor: FloorFilter;
  selectedRoom: RoomSpec | null;
  activeWalkRoom: RoomSpec | null;
  resetSignal: number;
  onDetectedWalkRoom: (room: RoomSpec) => void;
  orbitEnabled?: boolean;
  cameraPreset?: "iso" | "top";
  presetSignal?: number;
  autoFocusOnSelect?: boolean;
  focusSignal?: number;
}

const EYE_HEIGHT = 1.64;
const MOVEMENT_KEYS = new Set([
  "KeyW",
  "KeyA",
  "KeyS",
  "KeyD",
  "ArrowUp",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
]);
const WALK_EULER = new THREE.Euler(0, 0, 0, "YXZ");

export function CameraRig({
  property,
  viewMode,
  visibleFloor,
  selectedRoom,
  activeWalkRoom,
  resetSignal,
  onDetectedWalkRoom,
  orbitEnabled = true,
  cameraPreset = "iso",
  presetSignal = 0,
  autoFocusOnSelect = true,
  focusSignal = 0,
}: CameraRigProps) {
  const { camera, gl } = useThree();
  const orbitRef = useRef<React.ComponentRef<typeof OrbitControls>>(null);
  const selectedRoomRef = useRef<RoomSpec | null>(selectedRoom);
  selectedRoomRef.current = selectedRoom;
  const effectiveSelectedRoomId = autoFocusOnSelect ? (selectedRoom?.id ?? null) : null;
  const prevFocusSignalRef = useRef(focusSignal);

  const dollhousePosTarget = useRef<THREE.Vector3 | null>(null);
  const dollhouseLookTarget = useRef<THREE.Vector3 | null>(null);

  const walkGlidePos = useRef<THREE.Vector3 | null>(null);
  const walkGlideYaw = useRef<number | null>(null);
  const walkGlidePitch = useRef<number | null>(null);
  const yawRef = useRef(0);
  const pitchRef = useRef(-0.06);
  const isDraggingRef = useRef(false);
  const lastPointerRef = useRef({ x: 0, y: 0 });
  const keysRef = useRef<Record<string, boolean>>({});
  const lastDetectedRoomId = useRef<string | null>(null);

  useEffect(() => {
    if (viewMode !== "dollhouse") return;

    const fh = property.building.floorHeight;
    const currentRoom = selectedRoomRef.current;
    const isExplicitFocus = focusSignal !== prevFocusSignalRef.current;
    prevFocusSignalRef.current = focusSignal;

    if (cameraPreset === "top") {
      const targetX = currentRoom && isExplicitFocus ? currentRoom.bounds.x : 0;
      const targetZ = currentRoom && isExplicitFocus ? currentRoom.bounds.z : 0;
      const y =
        visibleFloor === "all"
          ? (property.building.floorCount * fh) / 2
          : visibleFloor * fh + 0.1;
      const dist =
        isExplicitFocus && currentRoom
          ? Math.max(currentRoom.bounds.width, currentRoom.bounds.depth) * 1.9 + 3
          : Math.max(property.building.lotWidth, property.building.lotDepth) * 1.15;
      dollhouseLookTarget.current = new THREE.Vector3(targetX, y, targetZ);
      dollhousePosTarget.current = new THREE.Vector3(
        targetX,
        y + Math.max(7.5, dist),
        targetZ + 0.12
      );
      return;
    }

    if (currentRoom && (isExplicitFocus || (autoFocusOnSelect && visibleFloor !== "all"))) {
      const y = currentRoom.floor * fh + 0.8;
      dollhouseLookTarget.current = new THREE.Vector3(currentRoom.bounds.x, y, currentRoom.bounds.z);
      dollhousePosTarget.current = new THREE.Vector3(
        currentRoom.bounds.x + 5.8,
        y + 7.5,
        currentRoom.bounds.z + 6.5
      );
      return;
    }

    if (visibleFloor === "all") {
      const midY = (property.building.floorCount * fh) / 2;
      dollhouseLookTarget.current = new THREE.Vector3(0, midY * 0.7, 0);
      dollhousePosTarget.current = new THREE.Vector3(14.5, 11.5, 16.5);
    } else {
      const y = visibleFloor * fh + 0.5;
      dollhouseLookTarget.current = new THREE.Vector3(0, y, 0);
      dollhousePosTarget.current = new THREE.Vector3(10.5, y + 12.0, 12.5);
    }
  }, [
    viewMode,
    visibleFloor,
    effectiveSelectedRoomId,
    resetSignal,
    cameraPreset,
    presetSignal,
    autoFocusOnSelect,
    focusSignal,
    property.building.floorCount,
    property.building.floorHeight,
    property.building.lotWidth,
    property.building.lotDepth,
  ]);

  useEffect(() => {
    if (viewMode !== "walkthrough" || !activeWalkRoom) return;

    const y = activeWalkRoom.floor * property.building.floorHeight + EYE_HEIGHT;
    const wp = activeWalkRoom.walkPoint;
    walkGlidePos.current = new THREE.Vector3(wp.x, y, wp.z);
    walkGlideYaw.current = Math.atan2(-(wp.lookAtX - wp.x), -(wp.lookAtZ - wp.z));
    walkGlidePitch.current = -0.08;
    lastDetectedRoomId.current = activeWalkRoom.id;
  }, [viewMode, activeWalkRoom, property.building.floorHeight]);

  useEffect(() => {
    if (viewMode !== "walkthrough") return;

    const dom = gl.domElement;

    const onPointerDown = (e: PointerEvent) => {
      isDraggingRef.current = true;
      lastPointerRef.current = { x: e.clientX, y: e.clientY };
      walkGlideYaw.current = null;
      walkGlidePitch.current = null;
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!isDraggingRef.current) return;
      const dx = e.clientX - lastPointerRef.current.x;
      const dy = e.clientY - lastPointerRef.current.y;
      lastPointerRef.current = { x: e.clientX, y: e.clientY };

      yawRef.current -= dx * 0.0042;
      pitchRef.current = THREE.MathUtils.clamp(pitchRef.current - dy * 0.0035, -1.05, 0.85);
    };

    const onPointerUp = () => {
      isDraggingRef.current = false;
    };

    const onKeyDown = (e: KeyboardEvent) => {
      keysRef.current[e.code] = true;
      if (MOVEMENT_KEYS.has(e.code)) {
        walkGlidePos.current = null;
      }
    };

    const onKeyUp = (e: KeyboardEvent) => {
      keysRef.current[e.code] = false;
    };

    dom.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);

    return () => {
      dom.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
      isDraggingRef.current = false;
      keysRef.current = {};
    };
  }, [viewMode, gl]);

  useFrame((_, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);

    if (viewMode === "dollhouse") {
      if (dollhousePosTarget.current && dollhouseLookTarget.current && orbitRef.current) {
        const lerpAlpha = 1 - Math.exp(-5 * delta);
        camera.position.lerp(dollhousePosTarget.current, lerpAlpha);
        orbitRef.current.target.lerp(dollhouseLookTarget.current, lerpAlpha);
        orbitRef.current.update();

        if (
          camera.position.distanceTo(dollhousePosTarget.current) < 0.08 &&
          orbitRef.current.target.distanceTo(dollhouseLookTarget.current) < 0.08
        ) {
          dollhousePosTarget.current = null;
          dollhouseLookTarget.current = null;
        }
      }
      return;
    }

    const glideAlpha = 1 - Math.exp(-6.5 * delta);

    if (walkGlidePos.current) {
      camera.position.lerp(walkGlidePos.current, glideAlpha);
      if (camera.position.distanceTo(walkGlidePos.current) < 0.04) {
        camera.position.copy(walkGlidePos.current);
        walkGlidePos.current = null;
      }
    }

    if (walkGlideYaw.current !== null) {
      let diff = walkGlideYaw.current - yawRef.current;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      yawRef.current += diff * glideAlpha;
      if (Math.abs(diff) < 0.015) {
        yawRef.current = walkGlideYaw.current;
        walkGlideYaw.current = null;
      }
    }

    if (walkGlidePitch.current !== null) {
      pitchRef.current = THREE.MathUtils.lerp(pitchRef.current, walkGlidePitch.current, glideAlpha);
      if (Math.abs(pitchRef.current - walkGlidePitch.current) < 0.01) {
        pitchRef.current = walkGlidePitch.current;
        walkGlidePitch.current = null;
      }
    }

    const keys = keysRef.current;
    const forward = (keys.KeyW || keys.ArrowUp ? 1 : 0) - (keys.KeyS || keys.ArrowDown ? 1 : 0);
    const strafe = (keys.KeyD || keys.ArrowRight ? 1 : 0) - (keys.KeyA || keys.ArrowLeft ? 1 : 0);

    if (forward !== 0 || strafe !== 0) {
      const speed = 3.1 * delta;
      const sinY = Math.sin(yawRef.current);
      const cosY = Math.cos(yawRef.current);
      const halfW = property.building.lotWidth / 2 - 0.6;
      const halfD = property.building.lotDepth / 2 - 0.6;

      camera.position.x = THREE.MathUtils.clamp(
        camera.position.x + (-sinY * forward + cosY * strafe) * speed,
        -halfW,
        halfW
      );
      camera.position.z = THREE.MathUtils.clamp(
        camera.position.z + (-cosY * forward - sinY * strafe) * speed,
        -halfD,
        halfD
      );

      const currentFloor = Math.max(
        0,
        Math.round((camera.position.y - EYE_HEIGHT) / property.building.floorHeight)
      );
      const inside = property.building.rooms.find(
        (r) =>
          !r.isVoid &&
          r.floor === currentFloor &&
          Math.abs(camera.position.x - r.bounds.x) <= r.bounds.width / 2 &&
          Math.abs(camera.position.z - r.bounds.z) <= r.bounds.depth / 2
      );
      if (inside && inside.id !== lastDetectedRoomId.current) {
        lastDetectedRoomId.current = inside.id;
        onDetectedWalkRoom(inside);
      }
    }

    WALK_EULER.set(pitchRef.current, yawRef.current, 0);
    camera.quaternion.setFromEuler(WALK_EULER);
  });

  if (viewMode !== "dollhouse") return null;

  return (
    <OrbitControls
      ref={orbitRef}
      makeDefault
      enabled={orbitEnabled}
      enableDamping
      dampingFactor={0.08}
      minDistance={3.2}
      maxDistance={42}
      maxPolarAngle={Math.PI / 2 - 0.06}
      onStart={() => {
        dollhousePosTarget.current = null;
        dollhouseLookTarget.current = null;
      }}
    />
  );
}
