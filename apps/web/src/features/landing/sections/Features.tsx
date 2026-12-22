"use client";

import { useTranslations } from "next-intl";
import type { ReactNode } from "react";
import { HumWaves } from "@/components/hum/HumWaves";
import { Reveal } from "../shared/Reveal";
import {
  CountriesVisual,
  MoodVisual,
  ShareVisual,
  TimeVisual,
} from "./visuals";

type CardProps = {
  title: string;
  text: string;
  soon?: string;
  span: string;
  delay: number;
  children: ReactNode;
};

function Card({ title, text, soon, span, delay, children }: CardProps) {
  return (
    <li className={`${span} min-w-0`}>
      <Reveal delay={delay} className="h-full min-w-0">
        <article className="l-card flex h-full min-w-0 flex-col gap-5 p-6">
          {children}
          <div>
            <div className="flex items-center gap-2.5">
              <h3 className="text-xl font-bold tracking-tight">{title}</h3>
              {soon && <span className="l-soon">{soon}</span>}
            </div>
            <p className="hero-muted mt-2 leading-relaxed">{text}</p>
          </div>
        </article>
      </Reveal>
    </li>
  );
}

export function Features() {
  const t = useTranslations("Landing.features");
  return (
    <section
      id="fonctionnalites"
      className="relative isolate mx-auto w-full max-w-7xl px-6 py-24 md:px-10"
    >
      <HumWaves className="top-1/3 h-40" />
      <Reveal>
        <p className="l-eyebrow">{t("eyebrow")}</p>
        <h2 className="mt-4 max-w-2xl text-[clamp(2rem,4.4vw,3.5rem)] font-extrabold leading-[1.05] tracking-[-0.035em]">
          {t("title")}
        </h2>
      </Reveal>
      <ul className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-6">
        <Card
          span="md:col-span-4"
          delay={0}
          title={t("mood.title")}
          text={t("mood.text")}
        >
          <MoodVisual />
        </Card>
        <Card
          span="md:col-span-2"
          delay={0.08}
          title={t("countries.title")}
          text={t("countries.text")}
          soon={t("soon")}
        >
          <CountriesVisual />
        </Card>
        <Card
          span="md:col-span-3"
          delay={0}
          title={t("time.title")}
          text={t("time.text")}
        >
          <TimeVisual />
        </Card>
        <Card
          span="md:col-span-3"
          delay={0.08}
          title={t("share.title")}
          text={t("share.text")}
          soon={t("soon")}
        >
          <ShareVisual />
        </Card>
      </ul>
    </section>
  );
}
