import Image from "next/image";
import footerLinks from "@/data/footerLinks.json";

/* ── social icons ── */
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
    <footer className="full-bleed bg-[#0640C3] text-white">
      <div className="mx-auto max-w-7xl px-4 md:px-8">

        {/* ── main grid ── */}
        <div className="grid grid-cols-1 gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">

          {/* col 1 — brand */}
          <div>
            <Image
              src="/images/Footer-logo.png"
              alt="tripbooking.ai"
              width={350}
              height={48}
              className="h-22 w-auto object-contain -mt-8"
            />
            <p className="mt-4 text-sm leading-relaxed text-white/70">
              Dive into local recommendations for a truly authentic experience.
            </p>
            <div className="mt-6 flex items-start gap-3">
              <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/20">
                <IconPhone className="h-4 w-4" />
              </span>
              <div>
                <p className="text-xs text-white/60">Need help? Call us</p>
                <p className="mt-0.5 text-base font-extrabold tracking-wide">
                  1-800-222-8888
                </p>
              </div>
            </div>
          </div>

          {/* col 2 — company */}
          <div>
            <p className="text-sm font-bold text-white">Company</p>
            <ul className="mt-5 space-y-3.5">
              {footerLinks.company.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    className="text-sm text-white/65 transition-colors hover:text-white"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* col 3 — services */}
          <div>
            <p className="text-sm font-bold text-white">Services</p>
            <ul className="mt-5 space-y-3.5">
              {footerLinks.services.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    className="text-sm text-white/65 transition-colors hover:text-white"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* col 4 — newsletter + payments */}
          <div className="">
            <p className="text-base font-semibold text-white">Newsletter</p>

            {/* email input pill — matches design: large, white pill, big yellow button */}
            <div className="mt-4 flex items-center overflow-hidden rounded-full bg-white p-1.5 shadow-sm">
              <IconEmail className="ml-3 h-4 w-4 shrink-0 text-slate-400" />
              <input
                type="email"
                placeholder="Enter your email"
                className="h-10 min-w-0 flex-1 bg-transparent px-3 text-sm text-slate-700 placeholder:text-slate-400 focus:outline-none"
              />
              <button
                type="button"
                className="shrink-0 rounded-full bg-yellow-400 px-6 py-2.5 text-sm font-bold text-slate-900 transition-colors hover:bg-yellow-300"
              >
                Subscribe
              </button>
            </div>

            {/* payments */}
            <div className="mt-7">
              <p className="text-base font-semibold text-white">Payments</p>
              <div className="mt-3 flex flex-wrap items-center gap-2.5">
                {/* PayPal */}
                <span className="inline-flex h-5 w-[40px] items-center justify-center rounded border border-white/20 bg-white">
                  <Image src="/images/21 → paypal.png.png" alt="PayPal" width={56} height={20} className="h-5 w-auto object-contain" />
                </span>
                {/* Stripe — text only */}
                <span className="inline-flex h-5 w-[40px] items-center justify-center rounded border border-white/20 bg-white">
                  <span className="text-sm font-extrabold tracking-tight text-[#635bff]">stripe</span>
                </span>
                {/* Mastercard — two overlapping circles */}
                <span className="inline-flex h-5 w-[40px] items-center justify-center rounded border border-white/20 bg-white">
                  <span className="relative flex items-center">
                    <span className="h-4 w-4 rounded-full bg-red-500 opacity-90" />
                    <span className="-ml-3 h-4 w-4 rounded-full bg-yellow-400 opacity-90" />
                  </span>
                </span>
                {/* Skrill — text only */}
                <span className="inline-flex h-5 w-[40px] items-center justify-center rounded border border-white/20 bg-white">
                  <span className="text-[10px] font-extrabold text-[#862165]">Skrill</span>
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* ── bottom bar ── */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/15 py-6 text-sm text-white/60 sm:flex-row">
          <p>© 2024 Travila Inc. All rights reserved.</p>

          <div className="flex items-center gap-3">
            <span className="text-sm font-medium text-white/70">Follow us</span>
            {socials.map(({ label, Icon }) => (
              <button
                key={label}
                type="button"
                aria-label={label}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border-2 border-white/30 text-white transition-colors hover:border-white hover:bg-white/10"
              >
                <Icon className="h-5 w-5" />
              </button>
            ))}
          </div>
        </div>

      </div>
    </footer>
  );
}
