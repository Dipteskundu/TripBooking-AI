"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function Error({ error, reset }) {
  const router = useRouter();

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#080c1a] px-6 text-white">

      {/* ── background glows ── */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-red-700/15 blur-[140px]" />
        <div className="absolute bottom-0 left-1/2 h-64 w-96 -translate-x-1/2 rounded-full bg-orange-600/10 blur-[100px]" />
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.8) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />
      </div>

      {/* ── portrait card ── */}
      <div className="relative z-10 flex w-full max-w-sm flex-col items-center rounded-3xl border border-white/8 bg-white/4 px-8 py-12 text-center shadow-2xl backdrop-blur-xl">

        {/* icon */}
        <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-red-600/20 ring-1 ring-red-500/30">
          <svg className="h-10 w-10 text-red-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z" />
          </svg>
        </div>

        {/* error code */}
        <p className="mt-6 text-7xl font-black tracking-tighter text-white/10 select-none">
          500
        </p>

        {/* badge */}
        <span className="-mt-4 inline-flex items-center gap-1.5 rounded-full bg-red-500/15 px-3 py-1 text-xs font-semibold text-red-300 ring-1 ring-red-500/20">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-red-400" />
          Something went wrong
        </span>

        {/* heading */}
        <h1 className="mt-5 text-2xl font-extrabold leading-tight tracking-tight text-white sm:text-3xl">
          Unexpected<br />error occurred
        </h1>

        {/* description */}
        <p className="mt-3 text-sm leading-relaxed text-white/45">
          We hit a snag on our end. Try again or head back home — we&apos;re already working on it.
        </p>

        {/* divider */}
        <div className="my-7 h-px w-full bg-white/8" />

        {/* buttons — stacked for portrait */}
        <div className="flex w-full flex-col gap-3">
          {/* Try again */}
          <button
            type="button"
            onClick={reset}
            className="flex w-full items-center justify-center gap-2 rounded-2xl bg-red-600 py-3.5 text-sm font-bold text-white shadow-lg shadow-red-900/40 transition-all hover:bg-red-500 hover:-translate-y-0.5 active:translate-y-0"
          >
            <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
              <path fillRule="evenodd" d="M4 2a1 1 0 0 1 1 1v2.101a7.002 7.002 0 0 1 11.601 2.566 1 1 0 1 1-1.885.666A5.002 5.002 0 0 0 5.999 7H9a1 1 0 0 1 0 2H4a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1Zm.008 9.057a1 1 0 0 1 1.276.61A5.002 5.002 0 0 0 14.001 13H11a1 1 0 1 1 0-2h5a1 1 0 0 1 1 1v5a1 1 0 1 1-2 0v-2.101a7.002 7.002 0 0 1-11.601-2.566 1 1 0 0 1 .61-1.276Z" clipRule="evenodd" />
            </svg>
            Try Again
          </button>

          {/* Home */}
          <Link
            href="/"
            className="flex w-full items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/6 py-3.5 text-sm font-bold text-white backdrop-blur-sm transition-all hover:bg-white/12 hover:-translate-y-0.5 active:translate-y-0"
          >
            <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
              <path d="M10.707 2.293a1 1 0 0 0-1.414 0l-7 7A1 1 0 0 0 3 11h1v6a1 1 0 0 0 1 1h4v-4h2v4h4a1 1 0 0 0 1-1v-6h1a1 1 0 0 0 .707-1.707l-7-7Z" />
            </svg>
            Back to Home
          </Link>

          {/* Go back */}
          <button
            type="button"
            onClick={() => router.back()}
            className="flex w-full items-center justify-center gap-2 rounded-2xl border border-white/8 py-3 text-sm font-medium text-white/50 transition-all hover:text-white/80"
          >
            <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
              <path fillRule="evenodd" d="M17 10a.75.75 0 0 1-.75.75H5.612l4.158 3.96a.75.75 0 1 1-1.04 1.08l-5.5-5.25a.75.75 0 0 1 0-1.08l5.5-5.25a.75.75 0 1 1 1.04 1.08L5.612 9.25H16.25A.75.75 0 0 1 17 10Z" clipRule="evenodd" />
            </svg>
            Go Back
          </button>
        </div>

      </div>

      {/* ── footer brand ── */}
      <p className="absolute bottom-6 text-[11px] font-medium tracking-widest text-white/20 uppercase">
        tripbooking.ai
      </p>

    </main>
  );
}
