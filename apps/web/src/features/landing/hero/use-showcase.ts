"use client";

import { animate, useMotionValue, useReducedMotion } from "motion/react";
import { useCallback, useEffect, useState } from "react";
import { TRACKS, TRACK_SECONDS } from "./tracks";

export function useShowcase() {
  const reduce = useReducedMotion();
  const progress = useMotionValue(0);
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const n = TRACKS.length;

  const select = useCallback(
    (i: number) => {
      progress.set(0);
      setActive(((i % n) + n) % n);
    },
    [n, progress],
  );
  const next = useCallback(() => select(active + 1), [active, select]);
  const prev = useCallback(() => select(active - 1), [active, select]);

  // Progress runs linearly; when it completes, the next track starts.
  useEffect(() => {
    if (!playing || reduce) return;
    const controls = animate(progress, 1, {
      duration: TRACK_SECONDS * (1 - progress.get()),
      ease: "linear",
      onComplete: next,
    });
    return () => controls.stop();
  }, [active, playing, reduce, progress, next]);

  return {
    active,
    playing,
    progress,
    select,
    next,
    prev,
    toggle: () => setPlaying((p) => !p),
  };
}
