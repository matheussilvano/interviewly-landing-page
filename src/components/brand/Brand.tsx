import { cn } from "@/lib/cn";

type BrandProps = {
  className?: string;
};

export function Brand({ className }: BrandProps) {
  return (
    <span
      className={cn(
        "flex items-baseline font-black tracking-tight text-[22px] leading-none",
        className
      )}
    >
      <span className="italic text-[color:var(--petrol-800)]">Interview</span>
      <span className="italic text-[color:var(--orange-600)]">ly</span>
    </span>
  );
}
