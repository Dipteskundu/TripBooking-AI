"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { revealProps, staggerVariants } from "@/lib/motion";

const brands = [
  { alt: "CASA", src: "/images/CASA.png", boxClass: "h-7" },
  { alt: "EgyptAir", src: "/images/EgyptAir.png", boxClass: "h-13" },
  { alt: "Cubana", src: "/images/Cubana-de-Aviacion.png", boxClass: "h-8" },
  { alt: "Delta", src: "/images/delta_c_r.png", boxClass: "h-2.5" },
  { alt: "ATA Airlines", src: "/images/ata-airlines.png", boxClass: "h-14.5" },
  { alt: "WestJet", src: "/images/westjet_airlines.png", boxClass: "h-19" },
  { alt: "ABX Air", src: "/images/ABX-Air.png", boxClass: "h-7.5" },
];

export default function TrustedBrands() {
  const reducedMotion = useReducedMotion();
  const variants = staggerVariants({ reducedMotion, staggerChildren: 0.08, y: 14, duration: 0.4 });

  return (
    <motion.div {...revealProps({ reducedMotion, y: 30, duration: 0.5, amount: 0.3 })} className="py-10 md:py-14">
      <div className="flex flex-col items-start justify-between -gap-4 lg:flex-row lg:items-center">
        <div className="max-w-[280px] shrink-0">
          <h2 className="text-xl font-bold text-slate-900 md:text-2xl">
            Trusted by
          </h2>
          <p className="mt-2 text-[12px] leading-relaxed text-slate-400">
            We are a trusted partner of airlines, payment gateways, and travel
            services around the world.
          </p>
        </div>

        <motion.div
          variants={variants.container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.35 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:mt-0 lg:justify-end lg:gap-2"
        >
          {brands.map((b) => (
            <motion.div
              key={b.alt}
              variants={variants.item}
              whileHover={reducedMotion ? undefined : { scale: 1.03 }}
              transition={{ type: "spring", stiffness: 220, damping: 22 }}
              className="flex h-10 w-[100px] shrink-0 items-center justify-center rounded-lg bg-white px-2.5 py-1.5 shadow-sm ring-1 ring-slate-100"
            >
              <div className={`relative w-full ${b.boxClass}`}>
                <Image src={b.src} alt={b.alt} fill className="object-contain" sizes="100px" />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.div>
  );
}

