import navLinks from "@/data/navLinks.json";
import Button from "@/components/ui/Button";
import { IconSearch } from "@/components/ui/Icon";

export default function Navbar() {
  return (
    <header className="full-bleed relative z-20">
      <div className="bg-[#1f2a44] text-white/80">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <div className="flex h-9 items-center justify-end text-[11px]">
            Autodesigner 2.0 is here. The most popular AI generator just got even
            better!
          </div>
        </div>
      </div>

      <div className="bg-black/15 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <div className="flex h-16 items-center justify-between gap-4">
            <a
              href="#"
              className="text-white font-semibold tracking-tight text-lg"
            >
              tripbooking.ai
            </a>

            <nav className="hidden items-center gap-6 text-sm text-white/80 md:flex">
              {navLinks.map((item) => (
                <a
                  key={item.label}
                  href="#"
                  className="hover:text-white transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-3">
              <button
                type="button"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white/90 transition-colors hover:bg-white/15"
                aria-label="Search"
              >
                <IconSearch className="h-4 w-4" />
              </button>
              <Button className="bg-[#f7b733] text-slate-900 hover:bg-[#ffc34d] px-5">
                Sign In
              </Button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

