"use client";

import { useTranslations } from "next-intl";
import Link from "next/link";
import { Loader2Icon } from "lucide-react";
import { MotionConfig, motion, type Variants } from "motion/react";
import { MelodayzMusic } from "@/components/branding/logo";
import { Button } from "@/components/ui/button";
import { LocaleSwitcher } from "@/components/i18n/LocaleSwitcher";
import { HumWaves } from "@/components/hum/HumWaves";
import { LiveNow } from "./LiveNow";
import { Showcase } from "./Showcase";
import { TRACKS } from "./tracks";
import { useShowcase } from "./use-showcase";
import "../landing.css";
import "./hero.css";

type HeroProps = {
  onStart: () => void;
  isPending?: boolean;
};

const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
};
const rise: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 170, damping: 15 },
  },
};

export function Hero({ onStart, isPending = false }: HeroProps) {
  const t = useTranslations("Landing.hero");
  const s = useShowcase();
  const track = TRACKS[s.active];

  return (
    <MotionConfig reducedMotion="user">
      <section className="hero relative isolate flex min-h-dvh flex-col overflow-hidden">
        {/* Light borrowed from the current cover, like a blurred artwork backdrop. */}
        <motion.div
          aria-hidden
          initial={false}
          animate={{ backgroundColor: track.glow }}
          transition={{ duration: 1.4 }}
          className="hero-blob -z-10"
          style={{ width: 520, height: 520, top: "-12%", right: "-6%" }}
        />
        <motion.div
          aria-hidden
          initial={false}
          animate={{ backgroundColor: track.from }}
          transition={{ duration: 1.4 }}
          className="hero-blob hero-blob-b -z-10"
          style={{ width: 420, height: 420, bottom: "-14%", left: "28%" }}
        />

        <HumWaves className="top-[46%] h-48" />

        <header className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-6 md:px-10">
          <MelodayzMusic />
          <div className="flex items-center gap-3">
            <LocaleSwitcher className="hidden md:inline-flex" />
            <Link
              href="/auth/login"
              className="hero-ghost rounded-md px-4 py-1.5 text-sm font-semibold md:px-5 md:py-2"
            >
              {t("login")}
            </Link>
          </div>
        </header>

        <div className="relative z-10 mx-auto grid w-full max-w-7xl flex-1 items-center gap-14 px-6 pb-14 md:px-10 lg:grid-cols-[1.1fr_0.9fr]">
          <motion.div
            variants={stagger}
            initial="hidden"
            animate="show"
            className="flex flex-col items-start gap-7"
          >
            <motion.div variants={rise}>
              <LiveNow />
            </motion.div>

            <motion.h1
              variants={rise}
              className="text-[clamp(2.6rem,6.2vw,5.25rem)] font-extrabold leading-[1.02] tracking-[-0.04em]"
            >
              {t("titleLead")}{" "}
              <span className="hero-dim block">{t("titleDim")}</span>
            </motion.h1>

            <motion.p
              variants={rise}
              className="hero-muted max-w-lg text-lg leading-relaxed"
            >
              {t("lead")}
            </motion.p>

            <motion.div
              variants={rise}
              className="flex flex-wrap items-center gap-3"
            >
              <Button
                onClick={onStart}
                disabled={isPending}
                size="lg"
                className="hero-cta hum-hover h-12 min-w-52 rounded-full px-7 text-base font-bold"
              >
                {isPending ? (
                  <Loader2Icon
                    className="size-5 animate-spin"
                    aria-hidden="true"
                  />
                ) : (
                  t("start")
                )}
              </Button>
              <a
                href="#fonctionnalites"
                className="hero-secondary hum-hover inline-flex h-12 items-center rounded-md px-6 text-base font-semibold"
              >
                {t("discover")}
              </a>
            </motion.div>

            <motion.p variants={rise} className="hero-muted -mt-3 text-sm">
              {t("badge")}
            </motion.p>

            <motion.ul variants={rise} className="flex flex-wrap gap-2 pt-1">
              {(t.raw("chips") as string[]).map((f) => (
                <li
                  key={f}
                  className="hero-chip rounded-sm px-3 py-1.5 text-xs font-medium"
                >
                  {f}
                </li>
              ))}
            </motion.ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.9,
              delay: 0.25,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <Showcase
              tracks={TRACKS}
              active={s.active}
              playing={s.playing}
              progress={s.progress}
              onSelect={s.select}
              onToggle={s.toggle}
              onNext={s.next}
              onPrev={s.prev}
            />
          </motion.div>
        </div>

        <p className="hero-muted relative z-10 mx-auto w-full max-w-7xl px-6 pb-6 text-xs md:px-10">
          {t("credit")}
        </p>
      </section>
    </MotionConfig>
  );
}
