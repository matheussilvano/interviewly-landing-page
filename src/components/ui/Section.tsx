import { cn } from "@/lib/cn";

type SectionProps = {
  id?: string;
  title: string;
  subtitle: string;
  className?: string;
  children: React.ReactNode;
};

export function Section({ id, title, subtitle, className, children }: SectionProps) {
  return (
    <section id={id} className={cn("section-bleed py-24", className)}>
      <div className="wrap-lg">
        <h2 className="mb-3 text-[clamp(24px,3vw,34px)] font-extrabold tracking-tight text-[color:var(--petrol-900)]">
          {title}
        </h2>
        <p className="mb-6 max-w-[70ch] text-sm leading-7 text-[color:var(--muted)] md:text-base">
          {subtitle}
        </p>
        {children}
      </div>
    </section>
  );
}
