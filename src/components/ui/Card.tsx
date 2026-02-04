import { cn } from "@/lib/cn";

export function Card({
  className,
  children
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "group relative overflow-hidden rounded-[var(--radius)] border border-[rgba(230,234,240,.95)] bg-white p-5 shadow-soft2 transition hover:-translate-y-1 hover:scale-[1.02] hover:shadow-[0_24px_60px_rgba(2,20,26,.14)]",
        className
      )}
    >
      <div className="pointer-events-none absolute inset-[-60%_-30%] opacity-90" aria-hidden>
        <div className="h-full w-full bg-[radial-gradient(circle_at_30%_30%,rgba(246,176,107,.18),transparent_58%)]" />
      </div>
      <div className="pointer-events-none absolute -inset-y-2 left-0 w-1/2 -translate-x-[120%] bg-[linear-gradient(120deg,transparent,rgba(255,255,255,.7),transparent)] opacity-0 transition duration-700 group-hover:translate-x-[220%] group-hover:opacity-60" />
      <div className="relative">{children}</div>
    </div>
  );
}
