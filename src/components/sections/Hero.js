"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

export default function Hero() {
  const reducedMotion = useReducedMotion();
  const duration = reducedMotion ? 0 : 0.6;
  const y = reducedMotion ? 0 : 30;

  return (
    <section className="full-bleed relative -mt-[104px]">
      <div className="relative h-[550px] md:h-[650px]">
        <Image
          src="/images/high-res-hero.png"
          alt="Tropical Beach"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />

        <div className="absolute inset-0 bg-black/35" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-64 bg-gradient-to-b from-transparent to-[#eef2ff]" />

        <div className="relative mx-auto flex h-full max-w-7xl flex-col items-center justify-center px-4 pt-20 text-center md:px-8 lg:pt-1">
          <motion.div
            initial={{ opacity: 0, y }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration, ease: "easeOut", delay: 0.2 }}
            className="mb-8 inline-flex items-center gap-2 rounded-full bg-amber-400 px-6 py-2.5 text-sm font-semibold text-white shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-transform hover:scale-105"
          >
            <span className="text-lg">🌍</span>
            Explore the world
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration, ease: "easeOut", delay: 0.4 }}
            className="max-w-4xl text-balance text-4xl font-bold leading-tight text-white md:text-5xl md:leading-[1.1] lg:text-6xl"
          >
            Your Gateway to Extraordinary Adventures
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration, ease: "easeOut", delay: 0.6 }}
            className="mt-6 max-w-2xl text-pretty text-sm leading-relaxed text-white/90 md:text-lg"
          >
            Pack your bags and let Travila redefine your travel experience.
            Where every journey is a story waiting to be told.
          </motion.p>
        </div>
      </div>
    </section>
  );
}

