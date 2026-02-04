import { cn } from "@/lib/cn";

type TagProps = {
  className?: string;
  variant?: "default" | "orange";
  children: React.ReactNode;
};

export function Tag({ className, variant = "default", children }: TagProps) {
  return (
    <span
      className={cn(
        "rounded-full border px-3 py-1.5 text-[12px] font-extrabold",
        variant === "orange"
          ? "border-[rgba(246,176,107,.40)] bg-[rgba(246,176,107,.16)] text-[color:var(--petrol-900)]"
          : "border-[rgba(17,74,92,.14)] bg-[rgba(17,74,92,.06)] text-[color:var(--petrol-900)]",
        className
      )}
    >
      {children}
    </span>
  );
}
