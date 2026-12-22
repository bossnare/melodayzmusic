"use client";

import { Pause, Play, SkipBack, SkipForward } from "lucide-react";
import {
  motion,
  useReducedMotion,
  useSpring,
  type MotionValue,
} from "motion/react";
import { useTranslations } from "next-intl";
import type { Track } from "./tracks";

type ShowcaseProps = {
  tracks: readonly Track[];
  active: number;
  playing: boolean;
  progress: MotionValue<number>;
  onSelect: (i: number) => void;
  onToggle: () => void;
  onNext: () => void;
  onPrev: () => void;
};

const spring = { type: "spring" as const, stiffness: 110, damping: 20 };
const cover = (t: Track) => `linear-gradient(145deg, ${t.from}, ${t.to})`;

function pose(d: number, n: number) {
  if (d === 0) return { x: "0%", scale: 1, rotate: 0, opacity: 1, z: 3 };
  if (d === 1) return { x: "42%", scale: 0.82, rotate: 7, opacity: 0.5, z: 2 };
  if (d === n - 1)
    return { x: "-42%", scale: 0.82, rotate: -7, opacity: 0.5, z: 2 };
  return { x: "0%", scale: 0.7, rotate: 0, opacity: 0, z: 1 };
}

export function Showcase({
  tracks,
  active,
  playing,
  progress,
  onSelect,
  onToggle,
  onNext,
  onPrev,
}: ShowcaseProps) {
  const reduce = useReducedMotion();
  const rx = useSpring(0, { stiffness: 120, damping: 18 });
  const ry = useSpring(0, { stiffness: 120, damping: 18 });
  const n = tracks.length;
  const t = tracks[active];
  const queue = Array.from({ length: n - 1 }, (_, k) => (active + k + 1) % n);
  const L = useTranslations("Landing.player");

  return (
    <div
      className="mx-auto w-full max-w-md"
      style={{ perspective: 1200 }}
      onPointerMove={(e) => {
        if (reduce) return;
        const r = e.currentTarget.getBoundingClientRect();
        ry.set(((e.clientX - r.left) / r.width - 0.5) * 10);
        rx.set(-((e.clientY - r.top) / r.height - 0.5) * 10);
      }}
      onPointerLeave={() => {
        rx.set(0);
        ry.set(0);
      }}
    >
      <motion.div
        style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
      >
        <div
          className="hum-bob relative mx-auto aspect-square w-[76%]"
          aria-hidden="true"
        >
          {tracks.map((tr, i) => {
            const p = pose((i - active + n) % n, n);
            return (
              <motion.div
                key={tr.id}
                className="pm-cover absolute inset-0"
                style={{ background: cover(tr), zIndex: p.z }}
                initial={false}
                animate={{
                  x: p.x,
                  scale: p.scale,
                  rotate: p.rotate,
                  opacity: p.opacity,
                }}
                transition={spring}
              />
            );
          })}
        </div>

        <div className="hero-glass relative z-10 -mt-12 flex flex-col gap-4 p-5">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="truncate text-xl font-bold tracking-tight">
                {t.title}
              </p>
              <p className="hero-muted truncate text-sm">
                {L("artist")} · {L(`countries.${t.country}`)}
              </p>
            </div>
            <span className="pm-license rounded-xs px-2 py-1 text-[11px] font-semibold">
              {t.license}
            </span>
          </div>

          <div className="pm-track h-1.5 overflow-hidden rounded-full">
            <motion.div
              className="h-full origin-left rounded-full bg-[var(--h-ink)]"
              style={{ scaleX: progress }}
            />
          </div>

          <div className="flex items-center justify-center gap-8">
            <button onClick={onPrev} aria-label={L("prev")} className="pm-icon">
              <SkipBack className="size-5" fill="currentColor" />
            </button>
            <button
              onClick={onToggle}
              aria-label={playing ? L("pause") : L("play")}
              className="pm-play hum-hover"
            >
              {playing ? (
                <Pause className="size-6" fill="currentColor" />
              ) : (
                <Play className="size-6 translate-x-0.5" fill="currentColor" />
              )}
            </button>
            <button
              onClick={onNext}
              aria-label={L("nextTrack")}
              className="pm-icon"
            >
              <SkipForward className="size-5" fill="currentColor" />
            </button>
          </div>

          <div className="border-t border-[var(--h-line)] pt-3">
            <p className="hero-muted pb-1.5 text-[11px] font-semibold uppercase tracking-[0.14em]">
              {L("next")}
            </p>
            <ul className="flex flex-col">
              {queue.map((i) => (
                <motion.li layout key={tracks[i].id} transition={spring}>
                  <button
                    onClick={() => onSelect(i)}
                    className="pm-row flex w-full items-center gap-3 rounded-md p-1.5 text-left"
                  >
                    <span
                      className="size-9 shrink-0 rounded-sm"
                      style={{ background: cover(tracks[i]) }}
                    />
                    <span className="min-w-0">
                      <span className="block truncate text-sm font-semibold">
                        {tracks[i].title}
                      </span>
                      <span className="hero-muted block truncate text-xs">
                        {L("artist")} · {L(`countries.${tracks[i].country}`)}
                      </span>
                    </span>
                  </button>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
