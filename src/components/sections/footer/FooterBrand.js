import { IconPhone } from "@/components/sections/footer/icons";

export default function FooterBrand() {
  return (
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
          <p className="mt-0.5 text-base font-extrabold tracking-wide">
            1-800-222-8888
          </p>
        </div>
      </div>
    </div>
  );
}

