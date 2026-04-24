"use client";

import tours from "@/data/tours.json";
import promos from "@/data/promos.json";
import SectionLayout from "@/components/layout/SectionLayout";
import TourCard from "@/components/cards/TourCard";
import PromoCard from "@/components/cards/PromoCard";
import { ChevronLeft, ChevronRight } from "@/components/ui/Chevrons";
import { motion, useReducedMotion } from "framer-motion";
import { buttonMotion, revealProps, staggerVariants } from "@/lib/motion";

function NavArrows({ reducedMotion, className = "" }) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <motion.button
        type="button"
        aria-label="Previous"
        className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500 shadow-sm transition-colors hover:border-slate-300 hover:bg-slate-50"
        {...(reducedMotion ? {} : buttonMotion)}
      >
        <ChevronLeft className="h-4 w-4" />
      </motion.button>
      <motion.button
        type="button"
        aria-label="Next"
        className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500 shadow-sm transition-colors hover:border-slate-300 hover:bg-slate-50"
        {...(reducedMotion ? {} : buttonMotion)}
      >
        <ChevronRight className="h-4 w-4" />
      </motion.button>
    </div>
  );
}

export default function FeaturedTours() {
  const reducedMotion = useReducedMotion();
  const variants = staggerVariants({
    reducedMotion,
    staggerChildren: 0.1,
    y: 18,
    duration: 0.45,
  });

  return (
    <SectionLayout className="pt-0">
      <motion.div {...revealProps({ reducedMotion, y: 40, duration: 0.5, amount: 0.25 })}>
        <div>
          <div className="flex items-start justify-between gap-6">
            <div>
              <h2 className="text-3xl font-extrabold text-slate-900 md:text-4xl">
                Our Featured Tours
              </h2>
              <p className="mt-2 text-sm text-slate-500">
                Favorite destinations based on customer reviews
              </p>
            </div>
            <NavArrows reducedMotion={reducedMotion} className="mt-1 hidden shrink-0 sm:flex" />
          </div>

          <motion.div
            variants={variants.container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
          >
            {tours.map((t) => (
              <motion.div key={t.id} variants={variants.item}>
                <TourCard {...t} />
              </motion.div>
            ))}
          </motion.div>

          <div className="mt-10 flex items-center gap-3">
            <motion.button
              type="button"
              aria-label="Previous promo"
              className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500 shadow-sm transition-colors hover:bg-slate-50 md:inline-flex"
              {...(reducedMotion ? {} : buttonMotion)}
            >
              <ChevronLeft className="h-4 w-4" />
            </motion.button>

            <motion.div
              variants={variants.container}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              className="grid min-w-0 flex-1 grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
            >
              {promos.map((p) => (
                <motion.div key={p.id} variants={variants.item}>
                  <PromoCard {...p} />
                </motion.div>
              ))}
            </motion.div>

            <motion.button
              type="button"
              aria-label="Next promo"
              className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500 shadow-sm transition-colors hover:bg-slate-50 md:inline-flex"
              {...(reducedMotion ? {} : buttonMotion)}
            >
              <ChevronRight className="h-4 w-4" />
            </motion.button>
          </div>
        </div>
      </motion.div>
    </SectionLayout>
  );
}
