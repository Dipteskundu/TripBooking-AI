"use client";

import { useEffect, useRef } from "react";

/**
 * Scroll-triggered reveal wrapper.
 *
 * Props:
 *   variant   – "reveal" | "reveal-soft" | "reveal-fade" | "reveal-left" |
 *               "reveal-right" | "reveal-scale"   (default: "reveal")
 *   className – extra classes, e.g. "delay-200"
 *   threshold – 0–1, portion visible before triggering (default: 0.1)
 *   as        – HTML tag (default: "div")
 */
export default function ScrollReveal({
  children,
  className = "",
  variant = "reveal",
  threshold = 0.1,
  as: Tag = "div",
}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Respect user's reduced-motion preference
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) {
      // Skip animation — just show immediately
      el.style.opacity = "1";
      return;
    }

    el.classList.add(variant);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("is-visible");
          observer.unobserve(el);
        }
      },
      {
        threshold,
        // start triggering slightly before element enters viewport
        rootMargin: "0px 0px -40px 0px",
      }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [variant, threshold]);

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}
