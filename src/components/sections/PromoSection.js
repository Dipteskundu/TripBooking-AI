"use client";

import promos from "@/data/promos.json";
import SectionLayout from "@/components/layout/SectionLayout";
import PromoCard from "@/components/cards/PromoCard";
import { motion, useReducedMotion } from "framer-motion";
import { revealProps, staggerVariants } from "@/lib/motion";

export default function PromoSection() {
  const reducedMotion = useReducedMotion();
  const variants = staggerVariants({
    reducedMotion,
    staggerChildren: 0.1,
    y: 16,
    duration: 0.45,
  });

  return (
    <SectionLayout className="pt-6">
      <motion.div {...revealProps({ reducedMotion, y: 40, duration: 0.5, amount: 0.25 })}>
        <motion.div
          variants={variants.container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
          className="grid grid-cols-1 gap-6 lg:grid-cols-3"
        >
          {promos.map((p) => (
            <motion.div key={p.id} variants={variants.item}>
              <PromoCard {...p} />
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </SectionLayout>
  );
}

