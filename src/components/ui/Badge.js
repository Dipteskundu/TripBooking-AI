import { cn } from "@/lib/cn";

export default function Badge({ className, ...props }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold",
        className
      )}
      {...props}
    />
  );
}

