"use client";

import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";

type PhaseKey = "morning" | "afternoon" | "evening" | "night";

function phaseOf(hour: number): PhaseKey {
  if (hour >= 6 && hour < 11) return "morning";
  if (hour >= 11 && hour < 18) return "afternoon";
  if (hour >= 18 && hour < 23) return "evening";
  return "night";
}

const pad = (n: number) => String(n).padStart(2, "0");

// A live status line from the visitor's own clock: the "time of day" idea made visible.
export function LiveNow() {
  const t = useTranslations("Landing.hero.now");
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const id = window.setInterval(() => setNow(new Date()), 30_000);
    return () => window.clearInterval(id);
  }, []);

  const key = phaseOf(now ? now.getHours() : 20);

  return (
    <span
      className={`hero-badge hero-muted inline-flex items-center gap-2.5 rounded-full px-3.5 py-1.5 text-xs font-medium tabular-nums transition-opacity duration-500 ${now ? "opacity-100" : "opacity-0"}`}
    >
      <i className="l-live-dot" aria-hidden="true" />
      <span>{t("label")}</span>
      <span className="text-[var(--h-ink)]">
        {now ? `${pad(now.getHours())}:${pad(now.getMinutes())}` : "--:--"}
      </span>
      <span aria-hidden="true">·</span>
      <span>{t(`${key}.name`)}</span>
      <span aria-hidden="true">·</span>
      <span>{t(`${key}.mood`)}</span>
    </span>
  );
}
