"use client";

import { useCallback, useRef, useState } from "react";
import { cloneBuilding } from "@/lib/building-ops";
import type { BuildingSpec } from "@/types/property";

const MAX_HISTORY = 40;

export function useBuildingHistory(initialBuilding: BuildingSpec) {
  const [building, setBuilding] = useState<BuildingSpec>(() => cloneBuilding(initialBuilding));
  const [history, setHistory] = useState<BuildingSpec[]>(() => [cloneBuilding(initialBuilding)]);
  const [historyIdx, setHistoryIdx] = useState(0);
  const [dirty, setDirty] = useState(false);

  const buildingRef = useRef(building);
  buildingRef.current = building;
  const historyIdxRef = useRef(historyIdx);
  historyIdxRef.current = historyIdx;

  const pushSnapshot = useCallback((next: BuildingSpec) => {
    setHistory((prev) => {
      const sliced = prev.slice(0, historyIdxRef.current + 1);
      const appended = [...sliced, cloneBuilding(next)];
      const trimmed =
        appended.length > MAX_HISTORY ? appended.slice(appended.length - MAX_HISTORY) : appended;
      setHistoryIdx(trimmed.length - 1);
      return trimmed;
    });
    setDirty(true);
  }, []);

  const commit = useCallback(
    (updater: (prev: BuildingSpec) => BuildingSpec) => {
      setBuilding((prev) => {
        const next = updater(prev);
        pushSnapshot(next);
        return next;
      });
    },
    [pushSnapshot]
  );

  const reset = useCallback((next: BuildingSpec) => {
    const fresh = cloneBuilding(next);
    setBuilding(fresh);
    setHistory([cloneBuilding(fresh)]);
    setHistoryIdx(0);
    setDirty(false);
    return fresh;
  }, []);

  const undo = useCallback((): boolean => {
    if (historyIdx <= 0) return false;
    const nextIdx = historyIdx - 1;
    setHistoryIdx(nextIdx);
    setBuilding(cloneBuilding(history[nextIdx]));
    setDirty(true);
    return true;
  }, [history, historyIdx]);

  const redo = useCallback((): boolean => {
    if (historyIdx >= history.length - 1) return false;
    const nextIdx = historyIdx + 1;
    setHistoryIdx(nextIdx);
    setBuilding(cloneBuilding(history[nextIdx]));
    setDirty(true);
    return true;
  }, [history, historyIdx]);

  return {
    building,
    buildingRef,
    setBuilding,
    dirty,
    canUndo: historyIdx > 0,
    canRedo: historyIdx < history.length - 1,
    commit,
    pushSnapshot,
    reset,
    undo,
    redo,
  };
}
