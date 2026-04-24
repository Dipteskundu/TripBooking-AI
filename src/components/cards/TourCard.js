"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Button from "@/components/ui/Button";

/* ── Icons ── */
const IconPin = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" />
  </svg>
);

const IconClock = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
  </svg>
);

const IconPeople = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </svg>
);

function Badge({ label }) {
  const isTopRated = label.toLowerCase().includes("top");
  return (
    <span className={`absolute left-4 top-4 z-10 rounded-full px-4 py-1.5 text-[11px] font-bold uppercase tracking-wider shadow-lg ${
      isTopRated ? "bg-white text-orange-500" : "bg-blue-600 text-white"
    }`}>
      {label}
    </span>
  );
}

export default function TourCard({ badge, title, location, meta, price, image }) {
  const [duration, guests] = meta ? meta.split("•").map((s) => s.trim()) : ["", ""];

  return (
    <motion.div 
      whileHover={{ scale: 1.04 }}
      transition={{ type: "spring", stiffness: 200 }}
      className="group relative flex flex-col overflow-hidden rounded-[2rem] border border-slate-100 bg-slate-50 transition-all duration-300 hover:shadow-2xl hover:shadow-slate-200/50"
    >
      
      {/* ── Image Section ── */}
      <div className="relative aspect-[4/3] w-full overflow-hidden">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-110"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
        {badge && <Badge label={badge} />}
        {/* Soft overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
      </div>

      {/* ── Content Section ── */}
      <div className="relative -mt-8 flex flex-1 flex-col rounded-t-[2rem] bg-gray-100 p-6 shadow-[0_-12px_24px_-10px_rgba(0,0,0,0.05)]">
        <div className="flex-1">
          <h3 className="text-xl font-bold tracking-tight text-slate-800 transition-colors group-hover:text-blue-600">
            {title}
          </h3>

          <div className="mt-3 flex items-center gap-1.5 text-sm font-medium text-slate-500">
            <IconPin className="h-4 w-4 text-blue-500" />
            <span>{location}</span>
          </div>

          <div className="mt-4 flex items-center gap-4 border-y border-slate-50 py-3">
            {duration && (
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-600">
                <IconClock className="h-4 w-4 text-slate-400" />
                {duration}
              </div>
            )}
            {guests && (
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-600">
                <IconPeople className="h-4 w-4 text-slate-400" />
                {guests}
              </div>
            )}
          </div>
        </div>

        {/* ── Footer ── */}
        <div className="mt-6 flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">From</span>
            <p className="text-2xl font-black text-slate-900">
              {price}
            </p>
          </div>
          
          <Button className="group/btn relative overflow-hidden rounded-xl bg-blue-600 px-6 py-3 text-sm font-bold text-white transition-all hover:bg-blue-700 hover:ring-4 hover:ring-blue-100">
            <span className="relative z-10">Book Now</span>
          </Button>
        </div>
      </div>
    </motion.div>
  );
}