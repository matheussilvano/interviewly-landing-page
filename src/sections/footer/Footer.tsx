import { Brand } from "@/components/brand/Brand";

export function Footer() {
  return (
    <footer className="section-bleed mt-6 border-t border-[rgba(230,234,240,.9)] py-10">
      <div className="wrap-lg">
        <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-[color:var(--muted)]">
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-2 text-sm font-extrabold text-[color:var(--petrol-900)]">
              © {new Date().getFullYear()}
              <Brand className="text-sm font-extrabold" />
            </div>
            <div className="text-sm font-bold text-[color:var(--muted)]">— interviewly.com.br</div>
          </div>
          <div className="ml-auto text-right font-bold text-[color:var(--muted)]">
            Contato: interviewly2@gmail.com
          </div>
        </div>
      </div>
    </footer>
  );
}
