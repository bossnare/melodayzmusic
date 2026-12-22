"use client";

import { motion } from "motion/react";
import { useTranslations } from "next-intl";
import { Reveal } from "../shared/Reveal";

type Item = { title: string; text: string };
type License = { tag: string; name: string };

const ease = [0.22, 1, 0.36, 1] as const;

// A hairline that draws itself from left to right when it enters the viewport.
function Rule({ delay = 0 }: { delay?: number }) {
  return (
    <motion.div
      aria-hidden="true"
      className="h-px origin-left bg-[var(--h-line)]"
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.9, ease, delay }}
    />
  );
}

export function Legal() {
  const t = useTranslations("Landing.legal");
  const words = t.raw("words") as string[];
  const items = t.raw("items") as Item[];
  const licenses = t.raw("licenses") as License[];

  return (
    <section
      id="gratuit-et-legal"
      className="relative mx-auto w-full max-w-7xl px-6 py-24 md:px-10"
    >
      <Reveal>
        <p className="l-eyebrow">{t("eyebrow")}</p>
        <h2 className="mt-6 text-[clamp(3rem,9vw,7.5rem)] font-extrabold leading-[0.95] tracking-[-0.05em]">
          {words.map((w, i) => (
            <span
              key={w}
              className={`block ${i === words.length - 1 ? "hero-dim" : ""}`}
            >
              {w}
            </span>
          ))}
        </h2>
      </Reveal>

      <div className="mt-16 grid items-start gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          {items.map((it, i) => (
            <div key={it.title}>
              <Rule delay={i * 0.12} />
              <Reveal delay={i * 0.12}>
                <details className="l-detail group" open={i === 0}>
                  <summary
                    data-ripple
                    className="l-row flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-xl font-bold tracking-tight md:text-2xl"
                  >
                    {it.title}
                    <span className="l-plus" aria-hidden="true" />
                  </summary>
                  <p className="hero-muted max-w-md pb-6 leading-relaxed">
                    {it.text}
                  </p>
                </details>
              </Reveal>
            </div>
          ))}
          <Rule delay={items.length * 0.12} />
        </div>

        <Reveal delay={0.15}>
          <div className="l-sheet p-6">
            <p className="l-eyebrow">{t("cardTitle")}</p>
            <div className="hum-bob my-7 w-fit">
              <motion.span
                className="l-stamp inline-block"
                initial={{ scale: 1.7, opacity: 0, rotate: -10 }}
                whileInView={{ scale: 1, opacity: 1, rotate: -4 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{
                  type: "spring",
                  stiffness: 260,
                  damping: 13,
                  delay: 0.3,
                }}
              >
                {licenses[0].tag}
              </motion.span>
            </div>
            <ul>
              {licenses.map((l) => (
                <li
                  key={l.tag}
                  className="flex items-center justify-between gap-4 border-t border-[var(--h-line)] py-3.5 text-sm"
                >
                  <span className="font-bold">{l.tag}</span>
                  <span className="hero-muted text-right">{l.name}</span>
                </li>
              ))}
            </ul>
            <p className="hero-muted mt-4 text-sm">{t("note")}</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
