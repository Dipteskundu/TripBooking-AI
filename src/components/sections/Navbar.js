"use client";

import navLinks from "@/data/navLinks.json";
import { IconSearch } from "@/components/ui/Icon";
import Image from "next/image";
import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { buttonMotion } from "@/lib/motion";
import { IconClose, IconMenu } from "@/components/ui/MenuIcons";
import MobileDrawer from "@/components/sections/navbar/MobileDrawer";

export default function Navbar() {
  const reducedMotion = useReducedMotion();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  const btn = reducedMotion ? {} : buttonMotion;

  return (
    <header
      className={`full-bleed sticky top-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-white/90 backdrop-blur-lg shadow-md" : "bg-transparent"
      }`}
    >
      <div className="bg-[#1f2a44] px-4 text-center text-[8px] text-white/80 lg:text-xs">
        <div className="mx-auto max-w-7xl py-2 leading-snug">
          Autodesigner 2.0 is here. The most popular AI generator just got even
          better!
        </div>
      </div>

      <div className="bg-black/15 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between gap-4 md:h-20">
            <a href="#" className="shrink-0">
              <Image
                src="/images/Tripbook-ai.png"
                alt="tripbooking.ai"
                width={180}
                height={44}
                className="h-12 w-auto object-contain sm:h-13 md:h-15 lg:h-18"
                priority
              />
            </a>

            <nav className="hidden items-center gap-6 md:flex">
              {navLinks.map((item) => (
                <a
                  key={item.label}
                  href="#"
                  className={`text-sm font-medium transition-colors hover:underline decoration-2 underline-offset-4 ${
                    scrolled
                      ? "text-slate-700 hover:text-blue-600"
                      : "text-white/80 hover:text-white"
                  }`}
                >
                  {item.label}
                </a>
              ))}
            </nav>


            <div className="flex items-center gap-2 sm:gap-3">
              <motion.button
                type="button"
                aria-label="Search"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/25"
                {...btn}
              >
                <IconSearch className="h-4 w-4" />
              </motion.button>






              <div className="hidden md:block">

                <motion.button
                  type="button"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#f7b733] px-4 py-2 text-sm font-bold text-slate-900 transition-all duration-300 hover:bg-[#ffc34d] md:px-5"
                  {...btn}
                >
                  Sign In
                </motion.button>
              </div>

              <motion.button
                type="button"
                onClick={() => setIsOpen((v) => !v)}
                aria-label="Toggle menu"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/25 md:hidden"
                {...btn}
              >
                {isOpen ? <IconClose className="h-5 w-5" /> : <IconMenu className="h-5 w-5" />}
              </motion.button>
            </div>
          </div>
        </div>
      </div>

      <MobileDrawer
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        reducedMotion={reducedMotion}
        navLinks={navLinks}
        buttonProps={btn}
      />
    </header>
  );
}
