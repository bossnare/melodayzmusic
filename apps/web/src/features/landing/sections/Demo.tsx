"use client";

import { AnimatePresence, motion } from "motion/react";
import { useTranslations } from "next-intl";
import { useMemo, useState } from "react";
import { HumWaves } from "@/components/hum/HumWaves";
import { Reveal } from "../shared/Reveal";
import { DEMO_COUNTRIES, DEMO_TRACKS } from "./demo-tracks";

const spring = { type: "spring" as const, stiffness: 130, damping: 18 };
const grad = (from: string, to: string) =>
  `linear-gradient(145deg, ${from}, ${to})`;

export function Demo() {
  const t = useTranslations("Landing.demo");
  const p = useTranslations("Landing.player");
  const [mood, setMood] = useState(62);
  const [country, setCountry] = useState<string>("all");

  const steps = t.raw("steps") as string[];
  const step = steps[mood < 34 ? 0 : mood < 67 ? 1 : 2];

  const rows = useMemo(
    () =>
      DEMO_TRACKS.filter((x) => country === "all" || x.country === country)
        .sort((a, b) => Math.abs(a.energy - mood) - Math.abs(b.energy - mood))
        .slice(0, 4),
    [mood, country],
  );
  const speed = 1.6 - (mood / 100) * 1.0; // calmer mood = slower bars

  return (
    <section
      id="demo"
      className="relative isolate mx-auto w-full max-w-7xl px-6 py-24 md:px-10"
    >
      <HumWaves className="top-[40%] h-52" />
      <Reveal>
        <p className="l-eyebrow">{t("eyebrow")}</p>
        <h2 className="mt-4 max-w-2xl text-[clamp(2rem,4.4vw,3.5rem)] font-extrabold leading-[1.05] tracking-[-0.035em]">
          {t("title")}
        </h2>
        <p className="hero-muted mt-4 max-w-lg text-lg leading-relaxed">
          {t("text")}
        </p>
      </Reveal>

      <div className="mt-14 grid items-start gap-5 lg:grid-cols-[5fr_7fr]">
        <Reveal>
          <div className="l-card flex flex-col gap-8 p-7">
            <div>
              <div className="mb-4 flex items-baseline justify-between">
                <span className="l-eyebrow">{t("mood")}</span>
                <span className="text-xl font-bold tracking-tight">{step}</span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={mood}
                onChange={(e) => setMood(Number(e.target.value))}
                aria-label={t("mood")}
                className="l-range"
              />
              <div className="hero-muted mt-3 flex justify-between text-[11px] font-medium">
                {steps.map((s) => (
                  <span key={s}>{s}</span>
                ))}
              </div>
            </div>

            <div>
              <span className="l-eyebrow mb-3 block">{t("country")}</span>
              <div className="flex flex-wrap gap-2">
                {["all", ...DEMO_COUNTRIES].map((c) => (
                  <button
                    key={c}
                    type="button"
                    data-ripple
                    aria-pressed={country === c}
                    onClick={() => setCountry(c)}
                    className="l-chip rounded-full px-3.5 py-2 text-[13px] font-semibold"
                  >
                    {c === "all" ? t("all") : p(`countries.${c}`)}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="l-card p-5">
            <div className="flex items-center justify-between px-2 pb-3.5 pt-1">
              <span className="l-eyebrow">{t("selection")}</span>
              <span className="l-soon">{t("preview")}</span>
            </div>
            <ul>
              <AnimatePresence mode="popLayout" initial={false}>
                {rows.map((r, i) => (
                  <motion.li
                    key={r.id}
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={spring}
                    className={`flex items-center gap-3.5 rounded-md px-2 py-2.5 transition-colors ${i === 0 ? "bg-[rgb(255_255_255/0.08)]" : ""}`}
                  >
                    <span
                      className="size-12 shrink-0 rounded-sm"
                      style={{ background: grad(r.from, r.to) }}
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-base font-bold tracking-tight">
                        {r.title}
                      </p>
                      <p className="hero-muted truncate text-[13px]">
                        {p("artist")} · {p(`countries.${r.country}`)}
                      </p>
                    </div>
                    <span className="l-tag hidden sm:inline">{r.license}</span>
                    <div
                      className="flex h-[26px] w-[34px] items-end gap-[3px]"
                      aria-hidden="true"
                    >
                      {[0.55, 0.91, 0.79, 1.03, 0.67].map((k, b) => (
                        <span
                          key={b}
                          className="l-bar"
                          style={{
                            height: `${Math.max(25, Math.round(r.energy * k))}%`,
                            ["--d" as string]: `${(speed * (0.8 + b * 0.1)).toFixed(2)}s`,
                            animationDelay: `${-b * 0.17}s`,
                          }}
                        />
                      ))}
                    </div>
                  </motion.li>
                ))}
              </AnimatePresence>
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
