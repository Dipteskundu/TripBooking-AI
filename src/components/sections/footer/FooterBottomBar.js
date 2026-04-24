"use client";

import { motion } from "framer-motion";
import { buttonMotion } from "@/lib/motion";
import { socials } from "@/components/sections/footer/icons";

export default function FooterBottomBar({ reducedMotion }) {
  return (
    <div className="flex flex-col items-center justify-between gap-4 border-t border-white/15 py-6 sm:flex-row">
      <p className="text-center text-sm text-white/60 sm:text-left">
        © 2024 Travila Inc. All rights reserved.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
        <span className="text-sm font-medium text-white/70">Follow us</span>
        {socials.map(({ label, Icon }) => (
          <motion.button
            key={label}
            type="button"
            aria-label={label}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border-2 border-white/30 text-white transition-colors hover:border-white hover:bg-white/10"
            {...(reducedMotion ? {} : buttonMotion)}
          >
            <Icon className="h-4 w-4" />
          </motion.button>
        ))}
      </div>
    </div>
  );
}

