import { IconCalendar, IconChevronDown, IconMapPin, IconSearch, IconUsers } from "@/components/ui/Icon";

/* ── Tours icon (compass/route) ── */
function IconRoute(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" />
      <path d="m16 8-2.5 6.5L8 16l2.5-6.5L16 8Z" fill="currentColor" opacity="0.75" />
    </svg>
  );
}

/* ── Hotel building icon ── */
function IconHotelBuilding(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <rect x="3" y="7" width="18" height="14" rx="1.5" stroke="currentColor" strokeWidth="2" />
      <path d="M16 21V12a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M9 7V5a3 3 0 0 1 6 0v2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <rect x="10.5" y="13.5" width="3" height="3" rx="0.5" fill="currentColor" opacity="0.5" />
    </svg>
  );
}

/* ── Single search field ── */
function Field({ icon: Icon, label, value }) {
  return (
    <button
      type="button"
      className="flex min-w-0 flex-1 flex-col justify-center px-4 md:px-5 py-3 text-left transition-colors hover:bg-slate-50/70 rounded-xl"
    >
      <p className="text-[11px] font-medium text-slate-400">{label}</p>
      <div className="mt-1 flex items-center gap-1.5">
        <Icon className="h-4 w-4 shrink-0 text-slate-300" />
        <span className="text-sm font-semibold text-slate-800 truncate">{value}</span>
        <IconChevronDown className="ml-auto h-4 w-4 shrink-0 text-slate-500" />
      </div>
    </button>
  );
}

export default function SearchBar() {
  return (
    <section className="relative z-30 -mt-20 md:-mt-24 px-4">
      <div className="mx-auto max-w-5xl">
        {/* outer card */}
        <div className="rounded-[24px] bg-white px-6 pt-5 pb-6 shadow-[0_20px_60px_rgba(15,23,42,0.06)] ring-1 ring-slate-900/5">

          {/* ── top row ── */}
          <div className="flex items-center justify-between px-2">
            <div className="flex items-center gap-6">
              {/* Tours — plain text tab */}
              <button
                type="button"
                className="flex items-center gap-1.5 text-sm font-semibold text-slate-800 transition-colors hover:text-slate-900"
              >
                <IconRoute className="h-5 w-5" />
                Tours
              </button>

              {/* Hotels — active yellow pill */}
              <button
                type="button"
                className="flex items-center gap-2 rounded-full bg-amber-400 px-5 py-2 text-sm font-semibold text-white shadow-[0_4px_14px_rgba(251,191,36,0.39)] transition-colors hover:bg-amber-500"
              >
                <IconHotelBuilding className="h-5 w-5 text-cyan-200" />
                Hotels
              </button>
            </div>

            <span className="text-sm font-medium text-slate-400">Need some help?</span>
          </div>

          {/* ── fields row ── */}
          <div className="mt-5 flex items-center rounded-2xl border border-slate-100 p-2">
            <Field
              icon={IconMapPin}
              label="Location"
              value="New York, USA"
            />
            
            <div className="h-10 w-[1px] bg-slate-100 shrink-0 mx-2" />
            
            <Field
              icon={IconCalendar}
              label="Check In & Check Out"
              value="02 January 2024"
            />
            
            <div className="h-10 w-[1px] bg-slate-100 shrink-0 mx-2" />
            
            <Field
              icon={IconUsers}
              label="Guest"
              value="2 adults, 2 children"
            />

            {/* Search button */}
            <div className="flex shrink-0 items-center pl-2 pr-1">
              <button
                type="button"
                className="flex items-center gap-2 rounded-full bg-blue-700 px-8 py-3.5 text-[15px] font-semibold text-white transition-colors hover:bg-blue-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                <IconSearch className="h-4 w-4" strokeWidth={2.5} />
                Search
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
