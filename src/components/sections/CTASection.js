import Image from "next/image";

function AppleIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M16.7 13.2c0-2.1 1.7-3.1 1.8-3.2-1-1.5-2.6-1.7-3.1-1.7-1.3-.1-2.5.8-3.1.8-.6 0-1.6-.8-2.7-.7-1.4 0-2.7.8-3.4 2.1-1.5 2.6-.4 6.4 1.1 8.5.7 1 1.6 2.2 2.8 2.1 1.1 0 1.6-.7 2.9-.7 1.3 0 1.7.7 2.9.7 1.2 0 2-.9 2.7-1.9.8-1.2 1.1-2.3 1.1-2.4-.1 0-2-.8-2-3.7Z" />
      <path d="M14.5 6.7c.6-.8 1-1.9.9-3-.9.1-2 .6-2.6 1.4-.6.7-1.1 1.9-.9 3 1 .1 2-.5 2.6-1.4Z" />
    </svg>
  );
}

function PlayIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M8 5v14l11-7-11-7Z" />
    </svg>
  );
}

export default function CTASection() {
  return (
    <section className="full-bleed py-10 md:py-14 bg-white">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        {/* blue banner */}
        <div className="relative overflow-hidden rounded-3xl bg-blue-600 px-8 py-12 md:px-14 md:py-16">

          {/* decorative glowing circle — right side */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full bg-blue-400/40 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-10 top-1/2 h-48 w-48 -translate-y-1/2 rounded-full bg-blue-300/30 blur-2xl"
          />

          {/* content */}
          <div className="relative z-10 max-w-lg">
            <h3 className="text-2xl font-extrabold leading-snug text-white md:text-3xl">
              Find The Best Travel
              <br />
              Deals Instantly With AI!
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-white/75">
              No more endless searching! Our AI scans thousands of travel
              packages to find you the best deals — Whether it&apos;s a budget
              getaway or a luxury escape, we&apos;ll match you with the best
              deal — instantly!
            </p>

            {/* store buttons */}
            <div className="mt-7 flex flex-wrap gap-3">
              {/* Apple Store */}
              <button
                type="button"
                className="inline-flex items-center gap-3 rounded-xl border border-white/20 bg-white px-5 py-3 text-slate-900 transition-colors hover:bg-white/90"
              >
                <AppleIcon className="h-5 w-5 shrink-0" />
                <span className="text-left leading-tight">
                  <span className="block text-[10px] font-medium text-slate-500">
                    Download on the
                  </span>
                  <span className="block text-sm font-bold">Apple Store</span>
                </span>
              </button>

              {/* Google Play */}
              <button
                type="button"
                className="inline-flex items-center gap-3 rounded-xl border border-white/20 bg-white px-5 py-3 text-slate-900 transition-colors hover:bg-white/90"
              >
                <PlayIcon className="h-5 w-5 shrink-0" />
                <span className="text-left leading-tight">
                  <span className="block text-[10px] font-medium text-slate-500">
                    Get it on
                  </span>
                  <span className="block text-sm font-bold">Google Play</span>
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* â”€â”€ payment marquee strip â”€â”€ */}
        <div className="mt-10 overflow-hidden py-8">
          {/* fade edges */}
          <div className="relative">
            <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-white to-transparent" />
            <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-white to-transparent" />

            {/* scrolling track — items duplicated for seamless loop */}
            <div className="animate-marquee items-center gap-14 py-4">

              {/* â”€â”€ set 1 â”€â”€ */}
              <div className="flex shrink-0 items-center gap-14 pr-14">
                <Image src="/images/21 â†’ paypal.png.png" alt="PayPal" width={90} height={28} className="h-7 w-auto object-contain" />
                <span className="text-xl font-extrabold tracking-tight text-[#635bff]">stripe</span>
                <span className="flex items-center gap-1.5 text-base font-bold text-slate-700">
                  <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-orange-500 text-[10px] font-black text-white">P</span>
                  Payoneer
                </span>
                <Image src="/images/21 â†’ visa.png.png" alt="VISA" width={70} height={28} className="h-7 w-auto object-contain" />
                <Image src="/images/21 â†’ cashapp.png.png" alt="Cash App" width={90} height={28} className="h-7 w-auto object-contain" />
                <Image src="/images/21 â†’ bitcoin.png.png" alt="Bitcoin" width={90} height={28} className="h-7 w-auto object-contain" />
                <Image src="/images/21 â†’ discover.png.png" alt="Discover" width={90} height={28} className="h-7 w-auto object-contain" />
              </div>

              {/* â”€â”€ set 2 (duplicate for seamless loop) â”€â”€ */}
              <div className="flex shrink-0 items-center gap-14 pr-14">
                <Image src="/images/21 â†’ paypal.png.png" alt="PayPal" width={90} height={28} className="h-7 w-auto object-contain" />
                <span className="text-xl font-extrabold tracking-tight text-[#635bff]">stripe</span>
                <span className="flex items-center gap-1.5 text-base font-bold text-slate-700">
                  <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-orange-500 text-[10px] font-black text-white">P</span>
                  Payoneer
                </span>
                <Image src="/images/21 â†’ visa.png.png" alt="VISA" width={70} height={28} className="h-7 w-auto object-contain" />
                <Image src="/images/21 â†’ cashapp.png.png" alt="Cash App" width={90} height={28} className="h-7 w-auto object-contain" />
                <Image src="/images/21 â†’ bitcoin.png.png" alt="Bitcoin" width={90} height={28} className="h-7 w-auto object-contain" />
                <Image src="/images/21 â†’ discover.png.png" alt="Discover" width={90} height={28} className="h-7 w-auto object-contain" />
              </div>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
