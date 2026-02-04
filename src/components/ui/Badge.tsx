import { cn } from "@/lib/cn";

type BadgeProps = {
  className?: string;
  children: React.ReactNode;
};

export function Badge({ className, children }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-white/60 bg-white/40 px-3 py-2 text-[13px] font-extrabold text-[color:var(--petrol-900)] shadow-[0_12px_30px_rgba(2,20,26,.08)] backdrop-blur",
        className
      )}
    >
      {children}
    </span>
  );
}
