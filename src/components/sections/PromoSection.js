import promos from "@/data/promos.json";
import SectionLayout from "@/components/layout/SectionLayout";
import PromoCard from "@/components/cards/PromoCard";

export default function PromoSection() {
  return (
    <SectionLayout className="pt-6">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {promos.map((p) => (
          <PromoCard key={p.id} {...p} />
        ))}
      </div>
    </SectionLayout>
  );
}

