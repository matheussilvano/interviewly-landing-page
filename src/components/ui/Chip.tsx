import { cn } from "@/lib/cn";

type ChipProps = {
  className?: string;
  children: React.ReactNode;
};

export function Chip({ className, children }: ChipProps) {
  return (
    <span
      className={cn(
        "whitespace-nowrap rounded-full border border-white/60 bg-white/50 px-3 py-1.5 text-[12px] font-extrabold text-[color:var(--petrol-900)] shadow-[0_10px_22px_rgba(2,20,26,.08)] backdrop-blur",
        className
      )}
    >
      {children}
    </span>
  );
}
