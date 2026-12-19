"use client";

import { MotionConfig } from "motion/react";
import { Hero } from "./hero/Hero";
import { Demo } from "./sections/Demo";
import { Features } from "./sections/Features";
import { FinalCta } from "./sections/FinalCta";
import { Footer } from "./sections/Footer";
import { Legal } from "./sections/Legal";
import "./landing.css";

type LandingProps = {
  onStart: () => void;
  isPending?: boolean;
};

// Hero, live demo, features, legal/trust, one call to action. Language comes from the document (<html lang>).
export function Landing({ onStart, isPending = false }: LandingProps) {
  return (
    <MotionConfig reducedMotion="user">
      <main className="landing dark">
        <Hero onStart={onStart} isPending={isPending} />
        <Demo />
        <Features />
        <Legal />
        <FinalCta onStart={onStart} isPending={isPending} />
        <Footer />
      </main>
    </MotionConfig>
  );
}
