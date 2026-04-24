"use client";

import Image from "next/image";
import Link from "next/link";
import { IconArrowRight } from "@/components/ui/Icon";
import { motion } from "framer-motion";

export default function DestinationCard({ id, title, image, tours }) {
  return (
    <Link href={`/destination/${id}`} className="group block">
      <motion.div 
        whileHover={{ scale: 1.04 }}
        transition={{ type: "spring", stiffness: 200 }}
        className="rounded-2xl border border-slate-200 bg-white p-3 shadow-sm transition-shadow hover:shadow-md"
      >
        {/* image with rounded corners */}
        <div className="relative h-44 w-full overflow-hidden rounded-xl">
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-110"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            priority={false}
          />
        </div>

        {/* info row */}
        <div className="mt-3 flex items-center justify-between gap-2 px-1 pb-1">
          <div>
            <p className="text-base font-bold text-slate-900">{title}</p>
            <p className="mt-0.5 text-xs text-slate-400">{tours}</p>
          </div>
          <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-slate-200 text-slate-500 transition-colors group-hover:border-blue-600 group-hover:bg-blue-600 group-hover:text-white">
            <IconArrowRight className="h-3.5 w-3.5" />
          </span>
        </div>
      </motion.div>
    </Link>
  );
}
