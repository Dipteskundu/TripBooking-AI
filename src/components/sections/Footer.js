"use client";

import footerLinks from "@/data/footerLinks.json";
import { motion, useReducedMotion } from "framer-motion";
import FooterBrand from "@/components/sections/footer/FooterBrand";
import FooterLinksColumn from "@/components/sections/footer/FooterLinksColumn";
import FooterNewsletter from "@/components/sections/footer/FooterNewsletter";
import FooterBottomBar from "@/components/sections/footer/FooterBottomBar";

export default function Footer() {
  const reducedMotion = useReducedMotion();

  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: reducedMotion ? 0 : 0.6, ease: "easeOut" }}
      viewport={{ once: true, amount: 0.2 }}
      className="full-bleed bg-[#1a3faa] text-white"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="py-12 lg:py-16">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1fr_2fr]">
            <FooterBrand />
            <FooterLinksColumn title="Company" links={footerLinks.company} />
            <FooterLinksColumn title="Services" links={footerLinks.services} />
            <FooterNewsletter reducedMotion={reducedMotion} />
          </div>
        </div>

        <FooterBottomBar reducedMotion={reducedMotion} />
      </div>
    </motion.footer>
  );
}

