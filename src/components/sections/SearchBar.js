"use client";

import { IconCalendar, IconChevronDown, IconMapPin, IconSearch, IconUsers } from "@/components/ui/Icon";
import { motion, useReducedMotion } from "framer-motion";
import { buttonMotion } from "@/lib/motion";

/* ── Tours icon (compass/route) ── */
function IconRoute(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" />
      <path d="m16 8-2.5 6.5L8 16l2.5-6.5L16 8Z" fill="currentColor" opacity="0.75" />
    </svg>
  );
}

/* ── Hotel building icon ── */
function IconHotelBuilding(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <rect x="3" y="7" width="18" height="14" rx="1.5" stroke="currentColor" strokeWidth="2" />
      <path d="M16 21V12a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M9 7V5a3 3 0 0 1 6 0v2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <rect x="10.5" y="13.5" width="3" height="3" rx="0.5" fill="currentColor" opacity="0.5" />
    </svg>
  );
}

/* ── Single search field ── */
function Field({ icon: Icon, label, value }) {
  return (
    <button
      type="button"
      className="flex min-w-0 flex-1 flex-col justify-center px-4 py-3 text-left transition-colors hover:bg-slate-50/70 rounded-xl md:px-5"
    >
      <p className="text-[11px] font-medium text-slate-400">{label}</p>
      <div className="mt-1 flex items-center gap-1.5">
        <Icon className="h-4 w-4 shrink-0 text-slate-300" />
        <span className="text-sm font-semibold text-slate-800 truncate">{value}</span>
        <IconChevronDown className="ml-auto h-4 w-4 shrink-0 text-slate-500" />
      </div>
    </button>
  );
}

export default function SearchBar() {
  const reducedMotion = useReducedMotion();

  return (
    <motion.section
      initial={{ opacity: 0, y: reducedMotion ? 0 : 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reducedMotion ? 0 : 0.5, ease: "easeOut", delay: 0.5 }}
      className="relative z-30 -mt-16 px-4 md:-mt-20"
    >
      <div className="mx-auto max-w-5xl">
        <div className="rounded-2xl bg-white px-4 pt-4 pb-4 shadow-[0_20px_60px_rgba(15,23,42,0.10)] ring-1 ring-slate-900/5 md:px-5 md:pt-5 md:pb-5">

          {/* ── top row: tabs + help ── */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              {/* Tours */}
              <button
                type="button"
                className="flex items-center gap-1.5 text-sm font-semibold text-slate-600 transition-colors hover:text-slate-900"
              >
                <IconRoute className="h-4 w-4" />
                Tours
              </button>
              {/* Hotels — active yellow pill */}
              <button
                type="button"
                className="flex items-center gap-2 rounded-full bg-yellow-400 py-1.5 pl-1.5 pr-4 text-sm font-bold text-slate-900 shadow-sm transition-colors hover:bg-yellow-300"
              >
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-teal-500 text-white">
                  <IconHotelBuilding className="h-4 w-4" />
                </span>
                Hotels
              </button>
            </div>
            <span className="hidden text-xs font-medium text-slate-400 sm:block">
              Need some help?
            </span>
          </div>

          {/* ── fields Row ── */}
          <div className="mt-5 flex flex-col gap-2 rounded-2xl border border-slate-100 p-1 md:flex-row md:items-center md:gap-0 md:p-2">
            <Field
              icon={IconMapPin}
              label="Location"
              value="New York, USA"
            />
            
            <div className="hidden h-10 w-[1px] bg-slate-100 shrink-0 mx-2 md:block" />
            
            <Field
              icon={IconCalendar}
              label="Check In & Check Out"
              value="02 January 2024"
            />
            
            <div className="hidden h-10 w-[1px] bg-slate-100 shrink-0 mx-2 md:block" />
            
            <Field
              icon={IconUsers}
              label="Guest"
              value="2 adults, 2 children"
            />

            {/* Search button */}
            <div className="mt-2 flex shrink-0 items-center px-1 md:mt-0 md:pl-2">
              <motion.button
                type="button"
                className="w-full flex items-center justify-center gap-2 rounded-full bg-blue-700 px-8 py-3.5 text-[15px] font-semibold text-white transition-colors hover:bg-blue-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 md:w-auto"
                {...buttonMotion}
              >
                <IconSearch className="h-4 w-4" strokeWidth={2.5} />
                Search
              </motion.button>
            </div>
          </div>

        </div>
      </div>
    </motion.section>
  );
}
