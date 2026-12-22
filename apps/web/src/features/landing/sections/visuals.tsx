"use client";

import { useTranslations } from "next-intl";

const AVATARS = [
  "linear-gradient(145deg,#5e7fc8,#1b2547)",
  "linear-gradient(145deg,#7c6db8,#241d44)",
  "linear-gradient(145deg,#5c9bb8,#15303f)",
];

export function MoodVisual() {
  const t = useTranslations("Landing.features.mood");
  return (
    <div className="l-visual flex-col gap-3">
      <div className="l-slide">
        <span className="l-thumb" />
      </div>
      <div className="flex w-[78%] justify-between text-[11px] font-medium text-[var(--h-muted)]">
        {(t.raw("labels") as string[]).map((l) => (
          <span key={l}>{l}</span>
        ))}
      </div>
    </div>
  );
}

export function CountriesVisual() {
  const t = useTranslations("Landing.features.countries");
  const base = t.raw("list") as string[];
  const list = [...base, ...base];
  const rev = [...list].reverse();
  return (
    <div className="l-visual flex-col gap-2.5" aria-hidden="true">
      <div className="l-marquee" style={{ ["--s" as string]: "40s" }}>
        {list.map((c, i) => (
          <span key={i} className="l-pill">
            {c}
          </span>
        ))}
      </div>
      <div
        className="l-marquee"
        style={{ ["--s" as string]: "52s", animationDirection: "reverse" }}
      >
        {rev.map((c, i) => (
          <span key={i} className="l-pill">
            {c}
          </span>
        ))}
      </div>
    </div>
  );
}

export function TimeVisual() {
  const t = useTranslations("Landing.features.time");
  return (
    <div className="l-visual gap-2">
      {(t.raw("slots") as string[]).map((s, i) => (
        <span
          key={s}
          className="l-slot"
          style={{ ["--delay" as string]: `${i * 2}s` }}
        >
          {s}
        </span>
      ))}
    </div>
  );
}

export function ShareVisual() {
  return (
    <div className="l-visual">
      <div className="flex pl-3" aria-hidden="true">
        {AVATARS.map((g) => (
          <span key={g} className="l-avatar" style={{ background: g }} />
        ))}
      </div>
    </div>
  );
}
