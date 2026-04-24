import Link from "next/link";
import BackButton from "@/components/ui/BackButton";

export default function NotFound() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#080c1a] px-6 text-white">

      {/* ── background: radial glow + noise texture ── */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {/* center glow */}
        <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-700/20 blur-[140px]" />
        {/* bottom accent */}
        <div className="absolute bottom-0 left-1/2 h-64 w-96 -translate-x-1/2 rounded-full bg-indigo-600/15 blur-[100px]" />
        {/* subtle dot grid */}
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
        <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-blue-600/20 ring-1 ring-blue-500/30">
          <svg className="h-10 w-10 text-blue-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z" />
          </svg>
        </div>

        {/* error code */}
        <p className="mt-6 text-7xl font-black tracking-tighter text-white/10 select-none">
          404
        </p>

        {/* badge */}
        <span className="-mt-4 inline-flex items-center gap-1.5 rounded-full bg-blue-500/15 px-3 py-1 text-xs font-semibold text-blue-300 ring-1 ring-blue-500/20">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-blue-400" />
          Page Not Found
        </span>

        {/* heading */}
        <h1 className="mt-5 text-2xl font-extrabold leading-tight tracking-tight text-white sm:text-3xl">
          Lost in the<br />digital void
        </h1>

        {/* description */}
        <p className="mt-3 text-sm leading-relaxed text-white/45">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
          Let&apos;s get you back on track.
        </p>

        {/* divider */}
        <div className="my-7 h-px w-full bg-white/8" />

        {/* buttons — stacked for portrait */}
        <div className="flex w-full flex-col gap-3">
          <Link
            href="/"
            className="flex w-full items-center justify-center gap-2 rounded-2xl bg-blue-600 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-900/50 transition-all hover:bg-blue-500 hover:-translate-y-0.5 active:translate-y-0"
          >
            <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
              <path d="M10.707 2.293a1 1 0 0 0-1.414 0l-7 7A1 1 0 0 0 3 11h1v6a1 1 0 0 0 1 1h4v-4h2v4h4a1 1 0 0 0 1-1v-6h1a1 1 0 0 0 .707-1.707l-7-7Z" />
            </svg>
            Back to Home
          </Link>

          <BackButton />
        </div>

      </div>

      {/* ── footer brand ── */}
      <p className="absolute bottom-6 text-[11px] font-medium tracking-widest text-white/20 uppercase">
        tripbooking.ai
      </p>

    </main>
  );
}
