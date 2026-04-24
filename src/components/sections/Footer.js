import Image from "next/image";
import footerLinks from "@/data/footerLinks.json";

function IconInstagram(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true" {...props}>
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  );
}

function IconFacebook(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

function IconX(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function IconYoutube(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" />
      <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="white" />
    </svg>
  );
}

function IconPhone(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 1.27h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.91a16 16 0 0 0 6 6l.91-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21.73 16.92z" />
    </svg>
  );
}

function IconEmail(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m2 7 10 7 10-7" />
    </svg>
  );
}

const socials = [
  { label: "Instagram", Icon: IconInstagram },
  { label: "Facebook",  Icon: IconFacebook  },
  { label: "X",         Icon: IconX         },
  { label: "YouTube",   Icon: IconYoutube   },
];

export default function Footer() {
  return (
    <footer className="full-bleed bg-[#1a3faa] text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* ════════════════════════════════
            MAIN CONTENT
            Mobile  : 1 col stacked
            Tablet  : 2 col (brand+newsletter | company+services)
            Desktop : 4 col custom widths
        ════════════════════════════════ */}
        <div className="py-12 lg:py-16">

          {/* top section — 4 cols on lg, 2 cols on md, 1 col on mobile */}
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1fr_2fr]">

            {/* ── col 1: brand ── */}
            <div>
              <p className="text-lg font-extrabold tracking-tight">
                tripb<span className="text-yellow-400">oo</span>king.ai
              </p>
              <p className="mt-3 text-sm leading-relaxed text-white/70">
                Dive into local recommendations for a truly authentic experience.
              </p>
              <div className="mt-5 flex items-start gap-3">
                <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/20">
                  <IconPhone className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs text-white/60">Need help? Call us</p>
                  <p className="mt-0.5 text-base font-extrabold tracking-wide">1-800-222-8888</p>
                </div>
              </div>
            </div>

            {/* ── col 2: company ── */}
            <div>
              <p className="text-sm font-bold text-white">Company</p>
              <ul className="mt-4 space-y-3">
                {footerLinks.company.map((l) => (
                  <li key={l.label}>
                    <a href={l.href} className="text-sm text-white/65 transition-colors hover:text-white">
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* ── col 3: services ── */}
            <div>
              <p className="text-sm font-bold text-white">Services</p>
              <ul className="mt-4 space-y-3">
                {footerLinks.services.map((l) => (
                  <li key={l.label}>
                    <a href={l.href} className="text-sm text-white/65 transition-colors hover:text-white">
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* ── col 4: newsletter + payments ── */}
            <div className="w-full min-w-0">
              <p className="text-sm font-bold text-white">Newsletter</p>

              {/* email pill — flex with min-w-0 to prevent overflow */}
              <div className="mt-4 flex w-full min-w-0 items-center overflow-hidden rounded-full bg-white p-1.5 shadow-sm">
                <IconEmail className="ml-2 h-4 w-4 shrink-0 text-slate-400" />
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="min-w-0 flex-1 bg-transparent px-2 text-sm text-slate-700 placeholder:text-slate-400 focus:outline-none"
                />
                <button
                  type="button"
                  className="shrink-0 rounded-full bg-yellow-400 px-3 py-2 text-xs font-bold text-slate-900 transition-colors hover:bg-yellow-300 sm:px-4 sm:text-sm"
                >
                  Subscribe
                </button>
              </div>

              {/* payments */}
              <div className="mt-6">
                <p className="text-sm font-bold text-white">Payments</p>
                <div className="mt-3 grid grid-cols-4 gap-2">
                  <span className="flex h-10 items-center justify-center rounded-lg border border-white/20 bg-white px-1">
                    <Image src="/images/21 → paypal.png.png" alt="PayPal" width={48} height={18} className="h-4 w-auto object-contain" />
                  </span>
                  <span className="flex h-10 items-center justify-center rounded-lg border border-white/20 bg-white">
                    <span className="text-xs font-extrabold tracking-tight text-[#635bff] sm:text-sm">stripe</span>
                  </span>
                  <span className="flex h-10 items-center justify-center rounded-lg border border-white/20 bg-white">
                    <span className="relative flex items-center">
                      <span className="h-5 w-5 rounded-full bg-red-500 opacity-90 sm:h-6 sm:w-6" />
                      <span className="-ml-2.5 h-5 w-5 rounded-full bg-yellow-400 opacity-90 sm:-ml-3 sm:h-6 sm:w-6" />
                    </span>
                  </span>
                  <span className="flex h-10 items-center justify-center rounded-lg border border-white/20 bg-white">
                    <span className="text-xs font-extrabold text-[#862165] sm:text-sm">Skrill</span>
                  </span>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* ── bottom bar ── */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/15 py-6 sm:flex-row">
          <p className="text-center text-sm text-white/60 sm:text-left">
            © 2024 Travila Inc. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
            <span className="text-sm font-medium text-white/70">Follow us</span>
            {socials.map(({ label, Icon }) => (
              <button
                key={label}
                type="button"
                aria-label={label}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border-2 border-white/30 text-white transition-colors hover:border-white hover:bg-white/10"
              >
                <Icon className="h-4 w-4" />
              </button>
            ))}
          </div>
        </div>

      </div>
    </footer>
  );
}
