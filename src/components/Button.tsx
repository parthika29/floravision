import { cn } from "@/lib/utils";
import type { ButtonHTMLAttributes, ReactNode } from "react";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "outline" | "solid";
  children: ReactNode;
};

export default function Button({ variant = "outline", className, children, ...rest }: Props) {
  const base =
    "inline-flex items-center justify-center rounded-md px-5 py-2 text-sm transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-ring";
  const styles =
    variant === "solid"
      ? "bg-primary text-primary-foreground hover:bg-primary/90"
      : "border border-border text-foreground hover:bg-muted";
  return (
    <button className={cn(base, styles, className)} {...rest}>
      {children}
    </button>
  );
}
