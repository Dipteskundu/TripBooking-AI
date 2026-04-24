"use client";
import { motion, useReducedMotion } from "framer-motion";
import { buttonMotion } from "@/lib/motion";

function AppleIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M16.7 13.2c0-2.1 1.7-3.1 1.8-3.2-1-1.5-2.6-1.7-3.1-1.7-1.3-.1-2.5.8-3.1.8-.6 0-1.6-.8-2.7-.7-1.4 0-2.7.8-3.4 2.1-1.5 2.6-.4 6.4 1.1 8.5.7 1 1.6 2.2 2.8 2.1 1.1 0 1.6-.7 2.9-.7 1.3 0 1.7.7 2.9.7 1.2 0 2-.9 2.7-1.9.8-1.2 1.1-2.3 1.1-2.4-.1 0-2-.8-2-3.7Z" />
      <path d="M14.5 6.7c.6-.8 1-1.9.9-3-.9.1-2 .6-2.6 1.4-.6.7-1.1 1.9-.9 3 1 .1 2-.5 2.6-1.4Z" />
    </svg>
  );
}

function PlayIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M8 5v14l11-7-11-7Z" />
    </svg>
  );
}

export default function CTASection() {
  const reducedMotion = useReducedMotion();

  return (
    <section className="full-bleed py-10 md:py-14 bg-white">
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
        className="mx-auto max-w-7xl px-4 md:px-8"
      >
        {/* blue banner */}
        <motion.div
          whileHover={reducedMotion ? undefined : { scale: 1.01 }}
          transition={{ type: "spring", stiffness: 220, damping: 26 }}
          className="relative overflow-hidden rounded-3xl bg-blue-600 px-8 py-12 md:px-14 md:py-16"
        >

          {/* decorative glowing circle — right side */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full bg-blue-400/40 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-10 top-1/2 h-48 w-48 -translate-y-1/2 rounded-full bg-blue-300/30 blur-2xl"
          />

          {/* content */}
          <div className="relative z-10 max-w-lg">
            <h3 className="text-2xl font-extrabold leading-snug text-white md:text-3xl">
              Find The Best Travel
              <br />
              Deals Instantly With AI!
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-white/75">
              No more endless searching! Our AI scans thousands of travel
              packages to find you the best deals — Whether it&apos;s a budget
              getaway or a luxury escape, we&apos;ll match you with the best
              deal — instantly!
            </p>

            {/* store buttons */}
            <div className="mt-7 flex flex-wrap gap-3">
              {/* Apple Store */}
              <motion.button
                type="button"
                className="inline-flex items-center gap-3 rounded-xl border border-white/20 bg-white px-5 py-3 text-slate-900 transition-colors hover:bg-white/90"
                {...(reducedMotion ? {} : buttonMotion)}
              >
                <AppleIcon className="h-5 w-5 shrink-0" />
                <span className="text-left leading-tight">
                  <span className="block text-[10px] font-medium text-slate-500">
                    Download on the
                  </span>
                  <span className="block text-sm font-bold">Apple Store</span>
                </span>
              </motion.button>

              {/* Google Play */}
              <motion.button
                type="button"
                className="inline-flex items-center gap-3 rounded-xl border border-white/20 bg-white px-5 py-3 text-slate-900 transition-colors hover:bg-white/90"
                {...(reducedMotion ? {} : buttonMotion)}
              >
                <PlayIcon className="h-5 w-5 shrink-0" />
                <span className="text-left leading-tight">
                  <span className="block text-[10px] font-medium text-slate-500">
                    Get it on
                  </span>
                  <span className="block text-sm font-bold">Google Play</span>
                </span>
              </motion.button>
            </div>
          </div>
        </motion.div>

      </motion.div>
    </section>
  );
} 
