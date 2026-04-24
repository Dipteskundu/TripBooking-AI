import Image from "next/image";

export default function PaymentPartners() {
  return (
    <section className="full-bleed overflow-hidden py-8 bg-white border-t border-slate-200 mt-14 mb-14">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        {/* fade edges */}
        <div className="relative">
    
          {/* scrolling track — items duplicated for seamless loop */}
          <div className="animate-marquee items-center gap-14 py-4">

            {/* ── set 1 ── */}
            <div className="flex shrink-0 items-center gap-14 pr-14">
              <Image src="/images/21 → paypal.png.png" alt="PayPal" width={90} height={28} className="h-7 w-auto object-contain" />
              <span className="text-xl font-extrabold tracking-tight text-[#635bff]">stripe</span>
              <span className="flex items-center gap-1.5 text-base font-bold text-slate-700">
                <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-orange-500 text-[10px] font-black text-white">P</span>
                Payoneer
              </span>
              <Image src="/images/21 → visa.png.png" alt="VISA" width={50} height={12} className="h-7 w-auto object-contain" />
              <Image src="/images/21 → cashapp.png.png" alt="Cash App" width={90} height={28} className="h-7 w-auto object-contain" />
              <Image src="/images/21 → bitcoin.png.png" alt="Bitcoin" width={90} height={28} className="h-7 w-auto object-contain" />
              <Image src="/images/21 → discover.png.png" alt="Discover" width={30} height={8} className="h-7 w-auto object-contain" />
            </div>

            {/* ── set 2 (duplicate for seamless loop) ── */}
            <div className="flex shrink-0 items-center gap-14 pr-14">
              <Image src="/images/21 → paypal.png.png" alt="PayPal" width={90} height={28} className="h-7 w-auto object-contain" />
              <span className="text-xl font-extrabold tracking-tight text-[#635bff]">stripe</span>
              <span className="flex items-center gap-1.5 text-base font-bold text-slate-700">
                <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-orange-500 text-[10px] font-black text-white">P</span>
                Payoneer
              </span>
              <Image src="/images/21 → visa.png.png" alt="VISA" width={50} height={12} className="h-7 w-auto object-contain" />
              <Image src="/images/21 → cashapp.png.png" alt="Cash App" width={90} height={28} className="h-7 w-auto object-contain" />
              <Image src="/images/21 → bitcoin.png.png" alt="Bitcoin" width={50} height={12} className="h-7 w-auto object-contain" />
              <Image src="/images/21 → discover.png.png" alt="Discover" width={30} height={8} className="h-6 w-auto object-contain" />
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
