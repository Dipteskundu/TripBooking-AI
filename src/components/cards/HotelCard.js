"use client";

import Image from "next/image";
import Button from "@/components/ui/Button";
import RatingStars from "@/components/ui/RatingStars";
import { motion } from "framer-motion";

function IconPin(props) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" {...props}>
      <path d="M8 1.5A4.5 4.5 0 0 0 3.5 6c0 3.5 4.5 8.5 4.5 8.5S12.5 9.5 12.5 6A4.5 4.5 0 0 0 8 1.5Z" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="8" cy="6" r="1.5" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

export default function HotelCard({ title, location, price, rating, image }) {
  return (
    <motion.div 
      whileHover={{ scale: 1.04 }}
      transition={{ type: "spring", stiffness: 200 }}
      className="group relative flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-sm transition-shadow hover:shadow-lg"
    >

      {/* ── image — top portion ── */}
      <div className="relative h-60 w-full shrink-0 overflow-hidden">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-110"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
      </div>

      {/* ── info sheet — white rounded top overlapping image ── */}
      <div className="relative -mt-8 flex flex-1 flex-col rounded-t-[2rem] bg-white p-6 shadow-[0_-12px_24px_-10px_rgba(0,0,0,0.05)]">
        {/* title */}
        <h3 className="text-xl font-extrabold leading-snug text-slate-900">
          {title}
        </h3>

        {/* location + stars */}
        <div className="mt-2 flex items-center justify-between gap-3">
          <span className="flex items-center gap-1.5 text-sm text-slate-400">
            <IconPin className="h-3.5 w-3.5 shrink-0" />
            {location}
          </span>
          <RatingStars value={rating} />
        </div>

        {/* price + cta */}
        <div className="mt-4 flex items-center justify-between gap-3">
          <p className="text-2xl font-extrabold text-slate-900">
            {price}{" "}
            <span className="text-sm font-normal text-slate-400">/ person</span>
          </p>
          <Button className="rounded-full bg-blue-600 px-6 py-3 text-sm font-bold text-white hover:bg-blue-700">
            Book Now
          </Button>
        </div>
      </div>
    </motion.div>
  );
}
