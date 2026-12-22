"use client";

import { Loader2Icon } from "lucide-react";
import { useTranslations } from "next-intl";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { HumWaves } from "@/components/hum/HumWaves";
import { Reveal } from "../shared/Reveal";

type FinalCtaProps = { onStart: () => void; isPending?: boolean };

export function FinalCta({ onStart, isPending = false }: FinalCtaProps) {
  const t = useTranslations("Landing.cta");
  return (
    <section
      id="commencer"
      className="mx-auto w-full max-w-7xl px-6 pb-24 md:px-10"
    >
      <Reveal>
        <div className="l-card l-card-xl isolate flex flex-col items-center gap-6 px-6 py-20 text-center">
          <HumWaves className="top-1/2 h-40 -translate-y-1/2" />
          <h2 className="text-[clamp(2.2rem,5vw,4rem)] font-extrabold leading-[1.03] tracking-[-0.04em]">
            {t("title")}
          </h2>
          <p className="hero-muted max-w-md text-lg leading-relaxed">
            {t("text")}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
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
            <Link
              href="/auth/login"
              className="hero-secondary hum-hover inline-flex h-12 items-center rounded-md px-6 text-base font-semibold"
            >
              {t("login")}
            </Link>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
