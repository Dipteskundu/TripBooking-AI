"use client";

import Image from "next/image";
import { IconArrowRight } from "@/components/ui/Icon";
import { cn } from "@/lib/cn";
import { motion } from "framer-motion";

export default function PromoCard({ title, cta, image, tone = "light", label }) {
  const isBlue = tone === "blue";
  const isSand = tone === "sand";
  const isLight = tone === "light";

  return (
    <motion.div
      whileHover={{ scale: 1.04 }}
      transition={{ type: "spring", stiffness: 200 }}
      className={cn(
        "group relative overflow-hidden rounded-2xl h-52",
        isBlue && "bg-blue-600",
        isSand && "bg-yellow-200",
      )}
    >
      {/* ── background / decorative image ── */}
      {isLight && (
        /* card 3: raw full-bleed photo, no overlay */
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-110"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
      )}
      {isBlue && (
        /* card 1: decorative image on the LEFT half */
        <div className="absolute left-0 top-0 h-full w-5/5">
          <Image
            src={image}
            alt=""
            fill
            className="object object-right transition-transform duration-500 group-hover:scale-110"
            sizes="33vw"
          />
          {/* fade edge so image blends into bg colour on the right */}
          <div className="absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-blue-600 to-transparent" />
        </div>
      )}
      {isSand && (
        /* card 2: decorative image on the RIGHT half */
        <div className="absolute right-0 top-0 h-full w-5/5">
          <Image
            src={image}
            alt=""
            fill
            className="object-cover object-left transition-transform duration-500 group-hover:scale-110"
            sizes="33vw"
          />
          {/* fade edge so image blends into bg colour on the left */}
          <div className="absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-yellow-200 to-transparent" />
        </div>
      )}

      {/* ── content ── */}
      <div
        className={cn(
          "absolute inset-0 flex flex-col justify-center p-5",
          isBlue ? "items-end text-right left-auto w-[60%] ml-auto" : "items-start text-left w-[65%]"
        )}
      >
        {/* label */}
        {label && (
          <p
            className={cn(
              "mb-1.5 text-[11px] font-semibold w-fit",
              isLight
                ? "rounded bg-white/95 px-2 py-0.5 text-slate-800"
                : isBlue
                ? "text-blue-100"
                : "text-slate-700"
            )}
          >
            {label}
          </p>
        )}

        {/* title */}
        {isLight ? (
          <h3 className="font-extrabold leading-tight text-xl text-slate-900 flex flex-col items-start gap-0.5 max-w-[80%]">
            <span className="inline bg-white/95 box-decoration-clone px-2 py-1 leading-[1.65] rounded">{title}</span>
          </h3>
        ) : (
          <h3
            className={cn(
              "font-extrabold leading-snug",
              isBlue ? "text-xl text-white" : "text-xl text-slate-900"
            )}
          >
            {title}
          </h3>
        )}

        {/* CTA button */}
        <button
          type="button"
          className={cn(
            "mt-4 inline-flex w-fit items-center gap-2 rounded-full px-4 py-2 text-xs font-bold transition-colors",
            isBlue || isLight
              ? "bg-yellow-400 text-slate-900 hover:bg-yellow-300"
              : "bg-blue-600 text-white hover:bg-blue-700"
          )}
        >
          {cta}
          <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-black/15">
            <IconArrowRight className="h-3 w-3" />
          </span>
        </button>
      </div>
    </motion.div>
  );
}
