"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { IconClose } from "@/components/ui/MenuIcons";

export default function MobileDrawer({
  isOpen,
  onClose,
  reducedMotion,
  navLinks,
  buttonProps,
}) {
  return (
    <AnimatePresence>
      {isOpen ? (
        <motion.div
          key="drawer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.2 }}
          className="fixed inset-0 z-[60] flex flex-col md:hidden"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/50"
            onClick={onClose}
          />

          <motion.div
            initial={{
              x: reducedMotion ? 0 : 24,
              opacity: reducedMotion ? 1 : 0,
            }}
            animate={{ x: 0, opacity: 1 }}
            exit={{
              x: reducedMotion ? 0 : 24,
              opacity: reducedMotion ? 1 : 0,
            }}
            transition={{
              duration: reducedMotion ? 0 : 0.25,
              ease: "easeOut",
            }}
            className="relative ml-auto flex h-full w-[86%] max-w-sm flex-col bg-[#1a2a50]"
          >
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
              <Image
                src="/images/Tripbook-ai.png"
                alt="tripbooking.ai"
                width={140}
                height={36}
                className="h-9 w-auto object-contain"
              />
              <motion.button
                type="button"
                onClick={onClose}
                aria-label="Close menu"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white"
                {...buttonProps}
              >
                <IconClose className="h-5 w-5" />
              </motion.button>
            </div>

            <nav className="flex flex-1 flex-col gap-1 overflow-y-auto px-5 py-6">
              {navLinks.map((item) => (
                <a
                  key={item.label}
                  href="#"
                  onClick={onClose}
                  className="rounded-xl px-4 py-3 text-base font-medium text-white/80 transition-colors hover:bg-white/10 hover:text-white"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="border-t border-white/10 px-5 py-5">
              <motion.button
                type="button"
                className="w-full rounded-full bg-[#f7b733] py-3 text-base font-bold text-slate-900 transition-all duration-300 hover:bg-[#ffc34d]"
                {...buttonProps}
              >
                Sign In
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

