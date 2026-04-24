"use client";

import navLinks from "@/data/navLinks.json";
import Button from "@/components/ui/Button";
import { IconSearch } from "@/components/ui/Icon";
import Image from "next/image";
import { useState } from "react";

function IconMenu(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <line x1="3" y1="6" x2="21" y2="6" />
      <line x1="3" y1="12" x2="21" y2="12" />
      <line x1="3" y1="18" x2="21" y2="18" />
    </svg>
  );
}

function IconClose(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="full-bleed sticky top-0 z-50">

      {/* ── announcement bar ── */}
      <div className="bg-[#1f2a44] px-4 text-center text-[8px] lg:text-xs text-white/80">
        <div className="mx-auto max-w-7xl py-2 leading-snug">
          Autodesigner 2.0 is here. The most popular AI generator just got even better!
        </div>
      </div>

      {/* ── main nav bar ── */}
      <div className="bg-black/15 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between gap-4 md:h-20">

            {/* Logo */}
            <a href="#" className="shrink-0">
              <Image
                src="/images/Tripbook-ai.png"
                alt="tripbooking.ai"
                width={250}
                height={60}
                className="h-24 w-auto object-contain sm:h-22 md:h-50 lg:h-34 -ml-11.5 lg:-ml-18"
                priority
              />
            </a>

            {/* Desktop nav links — hidden on mobile */}
            <nav className="hidden items-center gap-6 md:flex">
              {navLinks.map((item) => (
                <a
                  key={item.label}
                  href="#"
                  className="text-sm font-medium text-white/80 transition-colors hover:text-white"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            {/* Right side actions */}
            <div className="flex items-center gap-2 sm:gap-3">
              {/* Search icon — always visible */}
              <button
                type="button"
                aria-label="Search"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/25"
              >
                <IconSearch className="h-4 w-4" />
              </button>

              {/* Sign In — hidden on mobile, visible md+ */}
              <div className="hidden md:block">
                <Button className="bg-[#f7b733] px-4 py-2 text-sm font-bold text-slate-900 hover:bg-[#ffc34d] md:px-5">
                  Sign In
                </Button>
              </div>

              {/* Hamburger — only on mobile/tablet */}
              <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                aria-label="Toggle menu"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/25 md:hidden"
              >
                {isOpen ? <IconClose className="h-5 w-5" /> : <IconMenu className="h-5 w-5" />}
              </button>
            </div>

          </div>
        </div>
      </div>

      {/* ── mobile drawer ── */}
      {isOpen && (
        <div className="fixed inset-0 z-[60] flex flex-col bg-[#1a2a50] md:hidden">
          {/* drawer header */}
          <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
            <Image
              src="/images/Tripbook-ai.png"
              alt="tripbooking.ai"
              width={140}
              height={36}
              className="h-9 w-auto object-contain"
            />
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close menu"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white"
            >
              <IconClose className="h-5 w-5" />
            </button>
          </div>

          {/* nav links */}
          <nav className="flex flex-1 flex-col gap-1 overflow-y-auto px-5 py-6">
            {navLinks.map((item) => (
              <a
                key={item.label}
                href="#"
                onClick={() => setIsOpen(false)}
                className="rounded-xl px-4 py-3 text-base font-medium text-white/80 transition-colors hover:bg-white/10 hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Sign In at bottom */}
          <div className="border-t border-white/10 px-5 py-5">
            <Button className="w-full bg-[#f7b733] py-3 text-base font-bold text-slate-900 hover:bg-[#ffc34d]">
              Sign In
            </Button>
          </div>
        </div>
      )}

    </header>
  );
}
