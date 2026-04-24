import Image from "next/image";

export default function FooterPayments() {
  return (
    <div className="mt-6">
      <p className="text-sm font-bold text-white">Payments</p>
      <div className="mt-3 grid grid-cols-4 gap-2">
        <span className="flex h-10 items-center justify-center rounded-lg border border-white/20 bg-white px-1">
          <Image
            src="/images/21 → paypal.png.png"
            alt="PayPal"
            width={48}
            height={18}
            className="h-4 w-auto object-contain"
          />
        </span>
        <span className="flex h-10 items-center justify-center rounded-lg border border-white/20 bg-white">
          <span className="text-xs font-extrabold tracking-tight text-[#635bff] sm:text-sm">
            stripe
          </span>
        </span>
        <span className="flex h-10 items-center justify-center rounded-lg border border-white/20 bg-white">
          <span className="relative flex items-center">
            <span className="h-5 w-5 rounded-full bg-red-500 opacity-90 sm:h-6 sm:w-6" />
            <span className="-ml-2.5 h-5 w-5 rounded-full bg-yellow-400 opacity-90 sm:-ml-3 sm:h-6 sm:w-6" />
          </span>
        </span>
        <span className="flex h-10 items-center justify-center rounded-lg border border-white/20 bg-white">
          <span className="text-xs font-extrabold text-[#862165] sm:text-sm">
            Skrill
          </span>
        </span>
      </div>
    </div>
  );
}

