import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/Button";
import { Toast } from "@/components/ui/Toast";
import { FORM_ENDPOINT, FORM_SUCCESS_LINK } from "@/lib/constants";

const leadSchema = z.object({
  name: z.string().min(1, "Nome obrigatório"),
  email: z.string().email("Email inválido"),
  area: z.string().optional(),
  level: z.string().optional(),
  goal: z.string().optional()
});

type LeadFormValues = z.infer<typeof leadSchema>;

type ToastState = { type: "success" | "error"; message: string } | null;

export function LeadForm() {
  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm<LeadFormValues>({
    resolver: zodResolver(leadSchema),
    defaultValues: {
      name: "",
      email: "",
      area: "",
      level: "junior",
      goal: ""
    }
  });

  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");
  const [toast, setToast] = useState<ToastState>(null);

  useEffect(() => {
    if (!toast) return undefined;
    const timeout = window.setTimeout(() => setToast(null), 5200);
    return () => window.clearTimeout(timeout);
  }, [toast]);

  const onSubmit = async (data: LeadFormValues) => {
    setStatus("loading");
    setToast(null);

    try {
      const payload = {
        ...data,
        createdAt: new Date().toISOString(),
        _subject: "Novo lead Interviewly (V0)",
        _captcha: "false"
      };

      const response = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        throw new Error("send_failed");
      }

      setStatus("success");
    } catch (error) {
      setStatus("idle");
      setToast({
        type: "error",
        message: "Não foi possível enviar. Verifique os campos e tente novamente."
      });
    }
  };

  const onInvalid = () => {
    setToast({
      type: "error",
      message: "Não foi possível enviar. Verifique os campos e tente novamente."
    });
  };

  if (status === "success") {
    return (
      <div className="text-center">
        <h3 className="mb-2 text-lg font-extrabold text-[color:var(--petrol-900)]">Você está na lista!</h3>
        <p className="mb-5 text-sm text-[color:var(--muted)]">
          Para nos ajudar a criar a ferramenta ideal para você, poderia responder nossa pesquisa de 1 minuto?
        </p>
        <Button asChild variant="primary" size="lg" className="w-full">
          <a href={FORM_SUCCESS_LINK} target="_blank" rel="noopener noreferrer">
            Responder pesquisa de validação
          </a>
        </Button>
        <p className="mt-4 text-xs text-[color:var(--muted)]">
          Isso nos ajuda muito a priorizar as funções que você precisa.
        </p>
      </div>
    );
  }

  return (
    <form
      className="rounded-[20px] border border-white/70 bg-white/80 p-5 shadow-[0_20px_50px_rgba(2,20,26,.12)] backdrop-blur"
      onSubmit={handleSubmit(onSubmit, onInvalid)}
    >
      <div className="grid gap-3 md:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1 block text-xs font-extrabold text-[color:var(--petrol-900)]">
            Nome
          </label>
          <input
            id="name"
            {...register("name")}
            placeholder="Seu nome"
            className="w-full rounded-[14px] border border-[rgba(230,234,240,.95)] bg-white/90 px-3 py-3 text-sm text-[color:var(--text)] transition focus:border-[rgba(27,120,150,.55)] focus:outline-none focus:ring-4 focus:ring-[rgba(27,120,150,.10)]"
            aria-invalid={Boolean(errors.name)}
            required
          />
        </div>
        <div>
          <label htmlFor="email" className="mb-1 block text-xs font-extrabold text-[color:var(--petrol-900)]">
            Email
          </label>
          <input
            id="email"
            type="email"
            {...register("email")}
            placeholder="seuemail@exemplo.com"
            className="w-full rounded-[14px] border border-[rgba(230,234,240,.95)] bg-white/90 px-3 py-3 text-sm text-[color:var(--text)] transition focus:border-[rgba(27,120,150,.55)] focus:outline-none focus:ring-4 focus:ring-[rgba(27,120,150,.10)]"
            aria-invalid={Boolean(errors.email)}
            required
          />
        </div>
      </div>

      <div className="mt-3 grid gap-3 md:grid-cols-2">
        <div>
          <label htmlFor="area" className="mb-1 block text-xs font-extrabold text-[color:var(--petrol-900)]">
            Área / Cargo alvo
          </label>
          <input
            id="area"
            {...register("area")}
            placeholder="Ex: Suporte, Dados, Comercial..."
            className="w-full rounded-[14px] border border-[rgba(230,234,240,.95)] bg-white/90 px-3 py-3 text-sm text-[color:var(--text)] transition focus:border-[rgba(27,120,150,.55)] focus:outline-none focus:ring-4 focus:ring-[rgba(27,120,150,.10)]"
          />
        </div>
        <div>
          <label htmlFor="level" className="mb-1 block text-xs font-extrabold text-[color:var(--petrol-900)]">
            Nível
          </label>
          <select
            id="level"
            {...register("level")}
            className="w-full rounded-[14px] border border-[rgba(230,234,240,.95)] bg-white/90 px-3 py-3 text-sm text-[color:var(--text)] transition focus:border-[rgba(27,120,150,.55)] focus:outline-none focus:ring-4 focus:ring-[rgba(27,120,150,.10)]"
          >
            <option value="estagio">Estágio</option>
            <option value="junior">Júnior</option>
            <option value="pleno">Pleno</option>
            <option value="senior">Sênior</option>
            <option value="transicao">Transição de carreira</option>
          </select>
        </div>
      </div>

      <div className="mt-3">
        <label htmlFor="goal" className="mb-1 block text-xs font-extrabold text-[color:var(--petrol-900)]">
          O que você mais quer melhorar?
        </label>
        <textarea
          id="goal"
          {...register("goal")}
          placeholder="Ex: nervosismo, objetividade, storytelling, etc."
          className="min-h-[96px] w-full resize-y rounded-[14px] border border-[rgba(230,234,240,.95)] bg-white/90 px-3 py-3 text-sm text-[color:var(--text)] transition focus:border-[rgba(27,120,150,.55)] focus:outline-none focus:ring-4 focus:ring-[rgba(27,120,150,.10)]"
        />
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-3">
        <Button type="submit" variant="primary" size="lg" disabled={status === "loading"}>
          {status === "loading" ? "Enviando..." : "Quero entrar na lista"}
        </Button>
      </div>

      <p className="mt-3 text-xs text-[color:var(--muted)]">
        Ao enviar, você entra na lista de espera. Vamos avisar por email quando a V0 abrir.
      </p>

      {toast && <Toast variant={toast.type}>{toast.message}</Toast>}
    </form>
  );
}
