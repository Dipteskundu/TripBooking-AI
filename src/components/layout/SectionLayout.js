import { cn } from "@/lib/cn";

export default function SectionLayout({ children, className }) {
  return (
    <section className={cn("py-12 md:py-16 lg:py-20", className)}>
      {children}
    </section>
  );
}

