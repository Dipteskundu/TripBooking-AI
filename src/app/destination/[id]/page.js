import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import destinations from "@/data/destinations.json";
import SectionLayout from "@/components/layout/SectionLayout";

export default function DestinationPage({ params }) {
  const destination = destinations.find((d) => d.id === params.id);
  if (!destination) return notFound();

  return (
    <main className="flex-1">
      <section className="full-bleed relative overflow-hidden bg-slate-900">
        <div className="relative h-[320px] md:h-[380px]">
          <Image
            src={destination.image}
            alt={destination.title}
            fill
            className="object-cover opacity-80"
            sizes="100vw"
            priority
          />
          <div className="absolute inset-0 bg-black/40" />
          <div className="relative mx-auto flex h-full max-w-7xl items-end px-4 pb-10 md:px-8">
            <div>
              <p className="text-xs font-semibold text-white/70">
                Destination
              </p>
              <h1 className="mt-2 text-3xl font-semibold text-white md:text-4xl">
                {destination.title}
              </h1>
              <p className="mt-2 text-sm text-white/75">{destination.tours}</p>
            </div>
          </div>
        </div>
      </section>

      <SectionLayout>
        <div className="rounded-2xl bg-white p-6 shadow-[0_18px_60px_rgba(15,23,42,0.08)] ring-1 ring-slate-900/5">
          <p className="text-sm text-slate-600">
            This is a demo destination details screen powered by local JSON.
          </p>
          <Link
            href="/"
            className="mt-4 inline-flex text-sm font-semibold text-blue-700 hover:text-blue-800"
          >
            ← Back to Home
          </Link>
        </div>
      </SectionLayout>
    </main>
  );
}

