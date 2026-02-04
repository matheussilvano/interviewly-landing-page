import { cloneElement, isValidElement, type ReactElement, type ReactNode } from "react";
import { cn } from "@/lib/cn";

const baseStyles =
  "inline-flex items-center justify-center gap-2 rounded-[14px] font-extrabold transition will-change-transform focus-visible:outline-none cursor-pointer";

const variants = {
  primary:
    "bg-[linear-gradient(135deg,rgba(246,176,107,.95),rgba(27,120,150,.95))] text-white shadow-[0_18px_40px_rgba(27,120,150,.24)] hover:-translate-y-0.5 hover:shadow-[0_22px_50px_rgba(27,120,150,.32)]",
  ghost:
    "border border-[rgba(246,176,107,.35)] bg-white/60 text-[color:var(--petrol-900)] backdrop-blur hover:-translate-y-0.5 hover:bg-[rgba(246,176,107,.10)]",
  soft:
    "border border-[rgba(17,74,92,.14)] bg-[rgba(17,74,92,.04)] text-[color:var(--petrol-900)]"
};

const sizes = {
  sm: "px-4 py-2 text-sm",
  md: "px-4 py-3 text-sm",
  lg: "px-5 py-3 text-base"
};

type ButtonProps = {
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
  className?: string;
  asChild?: boolean;
  disabled?: boolean;
  children: ReactNode;
} & React.ButtonHTMLAttributes<HTMLButtonElement>;

export function Button({
  variant = "primary",
  size = "md",
  className,
  asChild,
  disabled,
  children,
  ...props
}: ButtonProps) {
  const classes = cn(
    baseStyles,
    variants[variant],
    sizes[size],
    disabled && "pointer-events-none opacity-70",
    className
  );

  if (asChild && isValidElement(children)) {
    return cloneElement(children as ReactElement, {
      className: cn((children as ReactElement).props.className, classes)
    });
  }

  return (
    <button className={classes} disabled={disabled} {...props}>
      {children}
    </button>
  );
}
