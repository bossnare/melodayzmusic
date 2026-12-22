"use client";

import { useEffect } from "react";
import "./ripple.css";

// One global listener, zero changes to Button. Ripples every shadcn Button
// (`data-slot="button"`) and anything marked `data-ripple`. Opt out with `data-no-ripple`.
const TARGET = '[data-slot="button"], [data-ripple]';

export function RippleRoot() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const onDown = (e: PointerEvent) => {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      const el = (e.target as Element | null)?.closest<HTMLElement>(TARGET);
      if (
        !el ||
        el.closest("[data-no-ripple]") ||
        el.matches(':disabled, [aria-disabled="true"]')
      )
        return;

      const rect = el.getBoundingClientRect();
      const size = Math.hypot(rect.width, rect.height) * 2;
      if (getComputedStyle(el).position === "static")
        el.style.position = "relative";

      let layer = el.querySelector<HTMLElement>(":scope > .ripple-layer");
      if (!layer) {
        layer = document.createElement("span");
        layer.className = "ripple-layer";
        layer.setAttribute("aria-hidden", "true");
        el.appendChild(layer);
      }
      for (const kind of ["ripple-fill", "ripple-ring"]) {
        const r = document.createElement("span");
        r.className = `ripple ${kind}`;
        r.style.width = r.style.height = `${size}px`;
        r.style.left = `${e.clientX - rect.left - size / 2}px`;
        r.style.top = `${e.clientY - rect.top - size / 2}px`;
        r.addEventListener("animationend", () => r.remove(), { once: true });
        layer.appendChild(r);
      }
    };

    document.addEventListener("pointerdown", onDown, { passive: true });
    return () => document.removeEventListener("pointerdown", onDown);
  }, []);

  return null;
}
