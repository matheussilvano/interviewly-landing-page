import { cn } from "@/lib/cn";

type ToastProps = {
  variant?: "success" | "error";
  className?: string;
  children: React.ReactNode;
};

export function Toast({ variant = "success", className, children }: ToastProps) {
  return (
    <div
      className={cn(
        "mt-3 rounded-[14px] border px-3 py-3 text-sm font-extrabold",
        variant === "success"
          ? "border-[rgba(34,197,94,.35)] bg-[rgba(34,197,94,.10)] text-[#166534]"
          : "border-[rgba(239,68,68,.35)] bg-[rgba(239,68,68,.08)] text-[#7f1d1d]",
        className
      )}
      role="status"
    >
      {children}
    </div>
  );
}
