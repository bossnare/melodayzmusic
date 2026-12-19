"use client";

import { useLocale, useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { setLocale } from "@/i18n/actions";
import { LOCALES } from "@/i18n/config";

export function LocaleSwitcher({ className = "" }: { className?: string }) {
  const locale = useLocale();
  const t = useTranslations("Landing.locale");
  const router = useRouter();
  const [pending, start] = useTransition();

  return (
    <div
      role="group"
      aria-label={t("label")}
      className={`hero-ghost rounded-sm p-0.5 text-xs font-semibold ${className}`}
    >
      {LOCALES.map((l) => (
        <button
          key={l}
          type="button"
          lang={l}
          aria-pressed={l === locale}
          disabled={pending}
          onClick={() =>
            start(async () => {
              await setLocale(l);
              router.refresh();
            })
          }
          className="rounded-[calc(var(--r-sm)-2px)] px-3 py-1.5 text-[var(--h-muted)] transition-colors aria-pressed:bg-[var(--h-ink)] aria-pressed:text-[var(--h-bg)]"
        >
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
