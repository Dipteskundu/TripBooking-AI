"use client";

import destinations from "@/data/destinations.json";
import SectionLayout from "@/components/layout/SectionLayout";
import DestinationCard from "@/components/cards/DestinationCard";
import { IconArrowRight } from "@/components/ui/Icon";
import { motion, useReducedMotion } from "framer-motion";
import { buttonMotion, revealProps, staggerVariants } from "@/lib/motion";

function SpecialCard({ reducedMotion }) {
  return (
    <div className="flex flex-col justify-between rounded-2xl bg-blue-600 p-6 text-white">
      <p className="text-2xl font-extrabold leading-snug tracking-tight">
        Crafting Your
        <br />
        Perfect Travel
        <br />
        Experience
      </p>

      <motion.button
        type="button"
        className="mt-6 flex items-center justify-between gap-3 rounded-full bg-yellow-400 py-3 pl-5 pr-3 text-sm font-bold text-slate-900 transition-colors hover:bg-yellow-300"
        {...(reducedMotion ? {} : buttonMotion)}
      >
        <span>
          <span className="mr-13">Browse</span>
          <br />
          All destinations
        </span>
        <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-900/15">
          <IconArrowRight className="h-4 w-4" />
        </span>
      </motion.button>
    </div>
  );
}

export default function PopularDestinations() {
  const reducedMotion = useReducedMotion();
  const variants = staggerVariants({
    reducedMotion,
    staggerChildren: 0.1,
    y: 20,
    duration: 0.45,
  });

  const firstRow = destinations.slice(0, 4);
  const secondRow = destinations.slice(4);

  return (
    <SectionLayout>
      <motion.div {...revealProps({ reducedMotion, y: 40, duration: 0.5, amount: 0.25 })}>
        <div>
          <div>
            <h2 className="text-3xl font-extrabold text-slate-900 md:text-4xl">
              Popular Destinations
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              Favorite destinations based on customer reviews
            </p>
          </div>

          <motion.div
            variants={variants.container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.25 }}
            className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
          >
            {firstRow.map((d) => (
              <motion.div key={d.id} variants={variants.item}>
                <DestinationCard {...d} />
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            variants={variants.container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.25 }}
            className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
          >
            {secondRow.map((d) => (
              <motion.div key={d.id} variants={variants.item}>
                <DestinationCard {...d} />
              </motion.div>
            ))}
            <motion.div variants={variants.item}>
              <SpecialCard reducedMotion={reducedMotion} />
            </motion.div>
          </motion.div>
        </div>
      </motion.div>
    </SectionLayout>
  );
}

