import Image from "next/image";
import Badge from "@/components/ui/Badge";

export default function Hero() {
  return (
    <section className="full-bleed relative -mt-[104px]">
      <div className="relative h-[550px] md:h-[650px]">
        <Image
          src="/images/high-res-hero.png"
          alt="Tropical Beach"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        {/* Slightly darker overlay for text readability */}
        <div className="absolute inset-0 bg-black/35" />
        {/* Bottom fade to blend with SearchBar section */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-64 bg-gradient-to-b from-transparent to-[#eef2ff]" />

        <div className="relative mx-auto flex h-full max-w-7xl flex-col items-center justify-center px-4 pt-20 lg:pt-1 text-center md:px-8">
          <div className="mb-8 inline-flex items-center gap-2 rounded-full bg-amber-400 px-6 py-2.5 text-sm font-semibold text-white shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-transform hover:scale-105">
             <span className="text-lg">🌍</span>
             Explore the world
          </div>

          <h1 className="max-w-4xl text-balance text-4xl font-bold leading-tight text-white md:text-5xl lg:text-6xl md:leading-[1.1]">
            Your Gateway to Extraordinary Adventures
          </h1>
          <p className="mt-6 max-w-2xl text-pretty text-sm leading-relaxed text-white/90 md:text-lg">
            Pack your bags and let Travila redefine your travel experience.
            Where every journey is a story waiting to be told.
          </p>
        </div>
      </div>
    </section>
  );
}
