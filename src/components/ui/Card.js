import { cn } from "@/lib/cn";

export default function Card({ className, ...props }) {
  return (
    <div
      className={cn(
        "rounded-2xl bg-white shadow-[0_18px_60px_rgba(15,23,42,0.08)] ring-1 ring-slate-900/5",
        "transition-transform duration-300 hover:-translate-y-0.5 hover:scale-[1.01]",
        className
      )}
      {...props}
    />
  );
}

