import hotels from "@/data/hotels.json";
import HotelCard from "@/components/cards/HotelCard";

function ChevronLeft(props) {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" {...props}>
      <path d="M13 5 8 10l5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ChevronRight(props) {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" {...props}>
      <path d="M7 5l5 5-5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function TopHotels() {
  return (
    <section
      className="full-bleed relative overflow-hidden bg-[#eaf4f9] bg-[url('/images/hotels-bg.png')] bg-cover bg-center bg-no-repeat"
    >
      <div className="relative mx-auto max-w-7xl px-4 py-14 md:px-8 md:py-20">

        {/* heading row */}
        <div className="flex items-start justify-between gap-6">
          <div>
            <h2 className="text-3xl font-extrabold text-slate-900 md:text-4xl">
              Top Rated Hotels
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Quality as judged by customers. Book at the ideal price!
            </p>
          </div>

          {/* arrow buttons */}
          <div className="mt-1 flex shrink-0 items-center gap-2">
            <button
              type="button"
              aria-label="Previous"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white text-slate-600 shadow-sm transition-colors hover:bg-slate-50"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              aria-label="Next"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white text-slate-600 shadow-sm transition-colors hover:bg-slate-50"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* cards grid */}
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {hotels.slice(0, 4).map((h) => (
            <HotelCard key={h.id} {...h} />
          ))}
        </div>

      </div>
    </section>
  );
}
