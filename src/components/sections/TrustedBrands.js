import Image from "next/image";

export default function TrustedBrands() {
  return (
    <div className="py-10 md:py-14">
      <div className="flex flex-col items-start justify-between -gap-4 lg:flex-row lg:items-center">
        {/* Left text — constrained so it wraps to ~3 lines */}
        <div className="max-w-[280px] shrink-0">
          <h2 className="text-xl font-bold text-slate-900 md:text-2xl">
            Trusted by
          </h2>
          <p className="mt-2 text-[12px] leading-relaxed text-slate-400">
            We are a trusted partner of airlines, payment
            gateways, and travel services around the world.
          </p>
        </div>

        {/* Right — logo cards */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:mt-0 lg:justify-end lg:gap-2">

          {/* CASA */}
          <div className="flex h-10 w-[100px] shrink-0 items-center justify-center rounded-lg bg-white px-2.5 py-1.5 shadow-sm ring-1 ring-slate-100">
            <div className="relative h-7 w-full">
              <Image src="/images/CASA.png" alt="CASA" fill className="object-contain" sizes="100px" />
            </div>
          </div>

          {/* EgyptAir */}
          <div className="flex h-10 w-[100px] shrink-0 items-center justify-center rounded-lg bg-white px-2.5 py-1.5 shadow-sm ring-1 ring-slate-100">
            <div className="relative h-13 w-full">
              <Image src="/images/EgyptAir.png" alt="EgyptAir" fill className="object-contain" sizes="100px" />
            </div>
          </div>

          {/* Cubana */}
          <div className="flex h-10 w-[100px] shrink-0 items-center justify-center rounded-lg bg-white px-2.5 py-1.5 shadow-sm ring-1 ring-slate-100">
            <div className="relative h-8 w-full">
              <Image src="/images/Cubana-de-Aviacion.png" alt="Cubana" fill className="object-contain" sizes="100px" />
            </div>
          </div>

          {/* Delta */}
          <div className="flex h-10 w-[100px] shrink-0 items-center justify-center rounded-lg bg-white px-2.5 py-1.5 shadow-sm ring-1 ring-slate-100">
            <div className="relative h-2.5 w-full">
              <Image src="/images/delta_c_r.png" alt="Delta" fill className="object-contain" sizes="100px" />
            </div>
          </div>

          {/* ATA Airlines */}
          <div className="flex h-10 w-[100px] shrink-0 items-center justify-center rounded-lg bg-white px-2.5 py-1.5 shadow-sm ring-1 ring-slate-100">
            <div className="relative h-14.5 w-full">
              <Image src="/images/ata-airlines.png" alt="ATA Airlines" fill className="object-contain" sizes="100px" />
            </div>
          </div>

          {/* WestJet */}
          <div className="flex h-10 w-[100px] shrink-0 items-center justify-center rounded-lg bg-white px-2.5 py-1.5 shadow-sm ring-1 ring-slate-100">
            <div className="relative h-19 w-full">
              <Image src="/images/westjet_airlines.png" alt="WestJet" fill className="object-contain" sizes="100px" />
            </div>
          </div>

          {/* ABX Air */}
          <div className="flex h-10 w-[100px] shrink-0 items-center justify-center rounded-lg bg-white px-2.5 py-1.5 shadow-sm ring-1 ring-slate-100">
            <div className="relative h-7.5 w-full">
              <Image src="/images/ABX-Air.png" alt="ABX Air" fill className="object-contain" sizes="100px" />
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
