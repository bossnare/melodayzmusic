'use client';

import { MotionConfig } from 'motion/react';
import { Hero } from './hero/Hero';
import { Features } from './sections/Features';
import { FinalCta } from './sections/FinalCta';
import { Footer } from './sections/Footer';
import './landing.css';

type LandingProps = {
  onStart: () => void;
  isPending?: boolean;
};

// Short on purpose: hero, what's coming, one call to action. Language comes from the document (<html lang>).
export function Landing({ onStart, isPending = false }: LandingProps) {
  return (
    <MotionConfig reducedMotion="user">
      <main className="landing dark">
        <Hero onStart={onStart} isPending={isPending} />
        <Features />
        <FinalCta onStart={onStart} isPending={isPending} />
        <Footer />
      </main>
    </MotionConfig>
  );
}
