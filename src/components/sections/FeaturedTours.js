import tours from "@/data/tours.json";
import promos from "@/data/promos.json";
import SectionLayout from "@/components/layout/SectionLayout";
import TourCard from "@/components/cards/TourCard";
import PromoCard from "@/components/cards/PromoCard";

function ChevronLeft(props) {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" {...props}>
      <path
        d="M13 5 8 10l5 5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ChevronRight(props) {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" {...props}>
      <path
        d="M7 5l5 5-5 5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function NavArrows({ className = "" }) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <button
        type="button"
        aria-label="Previous"
        className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500 shadow-sm transition-colors hover:border-slate-300 hover:bg-slate-50"
      >
        <ChevronLeft className="h-4 w-4" />
      </button>
      <button
        type="button"
        aria-label="Next"
        className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500 shadow-sm transition-colors hover:border-slate-300 hover:bg-slate-50"
      >
        <ChevronRight className="h-4 w-4" />
      </button>
    </div>
  );
}

export default function FeaturedTours() {
  return (
    <SectionLayout className="pt-0">
      {/* heading row */}
      <div className="flex items-start justify-between gap-6">
        <div>
          <h2 className="text-3xl font-extrabold text-slate-900 md:text-4xl">
            Our Featured Tours
          </h2>
          <p className="mt-2 text-sm text-slate-500">
            Favorite destinations based on customer reviews
          </p>
        </div>
        <NavArrows className="hidden sm:flex shrink-0 mt-1" />
      </div>

      {/* tour cards */}
      <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {tours.map((t) => (
          <TourCard key={t.id} {...t} />
        ))}
      </div>

      {/* promo banners */}
      <div className="mt-38 flex items-center gap-3">
        <button
          type="button"
          aria-label="Previous promo"
          className="hidden md:inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500 shadow-sm transition-colors hover:bg-slate-50"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>

        <div className="grid min-w-0 flex-1 grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {promos.map((p) => (
            <PromoCard key={p.id} {...p} />
          ))}
        </div>

        <button
          type="button"
          aria-label="Next promo"
          className="hidden md:inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500 shadow-sm transition-colors hover:bg-slate-50"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </SectionLayout>
  );
}
