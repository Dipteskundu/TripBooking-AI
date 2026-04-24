"use client";

import { motion } from "framer-motion";
import { buttonMotion } from "@/lib/motion";
import { IconEmail } from "@/components/sections/footer/icons";
import FooterPayments from "@/components/sections/footer/FooterPayments";

export default function FooterNewsletter({ reducedMotion }) {
  return (
    <div className="w-full min-w-0">
      <p className="text-sm font-bold text-white">Newsletter</p>

      <div className="mt-4 flex w-full min-w-0 items-center overflow-hidden rounded-full bg-white p-1.5 shadow-sm">
        <IconEmail className="ml-2 h-4 w-4 shrink-0 text-slate-400" />
        <input
          type="email"
          placeholder="Enter your email"
          className="min-w-0 flex-1 bg-transparent px-2 text-sm text-slate-700 placeholder:text-slate-400 focus:outline-none"
        />
        <motion.button
          type="button"
          className="shrink-0 rounded-full bg-yellow-400 px-3 py-2 text-xs font-bold text-slate-900 transition-colors hover:bg-yellow-300 sm:px-4 sm:text-sm"
          {...(reducedMotion ? {} : buttonMotion)}
        >
          Subscribe
        </motion.button>
      </div>

      <FooterPayments />
    </div>
  );
}

