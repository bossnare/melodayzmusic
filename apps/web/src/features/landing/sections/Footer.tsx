"use client";

import { useTranslations } from "next-intl";
import Link from "next/link";
import { LocaleSwitcher } from "@/components/i18n/LocaleSwitcher";
import { MelodayzMusic } from "@/components/branding/logo";

const LINKS = [
  { key: "terms", href: "/legal/conditions" },
  { key: "privacy", href: "/legal/confidentialite" },
] as const;

export function Footer() {
  const t = useTranslations("Landing.footer");
  return (
    <footer className="mx-auto w-full max-w-7xl border-t border-[var(--h-line)] px-6 py-10 md:px-10">
      <div className="flex flex-col justify-between gap-8 md:flex-row md:items-start">
        <div className="flex flex-col items-start gap-3">
          <MelodayzMusic />
          <p className="hero-muted max-w-xs text-sm">{t("tagline")}</p>
          <LocaleSwitcher className="inline-flex md:hidden" />
        </div>
        <nav aria-label={t("nav")}>
          <ul className="flex flex-wrap gap-x-8 gap-y-3 text-sm font-medium">
            {LINKS.map((l) => (
              <li key={l.key}>
                <Link href={l.href} data-ripple className="l-flink">
                  {t(l.key)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="hero-muted mt-10 flex flex-wrap items-center justify-between gap-3 text-xs">
        <a
          href="https://www.jamendo.com"
          target="_blank"
          rel="noopener noreferrer"
          data-ripple
          className="l-flink"
        >
          {t("credit")}
        </a>
        <span>© {new Date().getFullYear()} Melodayz</span>
      </div>
    </footer>
  );
}
