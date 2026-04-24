"use client";

import hotels from "@/data/hotels.json";
import HotelCard from "@/components/cards/HotelCard";
import Image from "next/image";
import hotelsBg from "../../../public/images/hotels-bg.png";
import { motion, useReducedMotion } from "framer-motion";
import { buttonMotion, revealProps, staggerVariants } from "@/lib/motion";
import { ChevronLeft, ChevronRight } from "@/components/ui/Chevrons";

export default function TopHotels() {
  const reducedMotion = useReducedMotion();
  const variants = staggerVariants({
    reducedMotion,
    staggerChildren: 0.1,
    y: 18,
    duration: 0.45,
  });

  return (
    <section className="full-bleed relative overflow-hidden">
      <Image
        src={hotelsBg}
        alt=""
        fill
        priority={false}
        className="object-cover"
        sizes="100vw"
      />
      <motion.div
        {...revealProps({ reducedMotion, y: 40, duration: 0.5, amount: 0.25 })}
        className="relative mx-auto max-w-7xl px-4 py-14 md:px-8 md:py-20"
      >
        <div className="flex items-start justify-between gap-6">
          <div>
            <h2 className="text-3xl font-extrabold text-slate-900 md:text-4xl">
              Top Rated Hotels
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Quality as judged by customers. Book at the ideal price!
            </p>
          </div>

          <div className="mt-1 flex shrink-0 items-center gap-2">
            <motion.button
              type="button"
              aria-label="Previous"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white text-slate-600 shadow-sm transition-colors hover:bg-slate-50"
              {...(reducedMotion ? {} : buttonMotion)}
            >
              <ChevronLeft className="h-4 w-4" />
            </motion.button>
            <motion.button
              type="button"
              aria-label="Next"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white text-slate-600 shadow-sm transition-colors hover:bg-slate-50"
              {...(reducedMotion ? {} : buttonMotion)}
            >
              <ChevronRight className="h-4 w-4" />
            </motion.button>
          </div>
        </div>

        <motion.div
          variants={variants.container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
          className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {hotels.slice(0, 3).map((h) => (
            <motion.div key={h.id} variants={variants.item}>
              <HotelCard {...h} />
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
