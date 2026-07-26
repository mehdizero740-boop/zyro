import { cn } from "@/lib/utils";
import Link from "next/link";
import type { ButtonHTMLAttributes } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost";
  href?: string;
}

export function Button({
  className,
  variant = "primary",
  href,
  children,
  ...props
}: ButtonProps) {
  const styles = cn(
    "inline-flex items-center justify-center gap-2 rounded-full px-8 py-4 font-display text-sm font-semibold uppercase tracking-wider transition-all duration-300",
    variant === "primary" &&
      "bg-zyro-yellow text-zyro-black hover:bg-white hover:scale-[1.03]",
    variant === "secondary" &&
      "border border-white/30 text-white hover:border-zyro-yellow hover:text-zyro-yellow",
    variant === "ghost" && "text-white hover:text-zyro-yellow",
    className
  );

  if (href) {
    return (
      <Link href={href} className={styles}>
        {children}
      </Link>
    );
  }

  return (
    <button className={styles} {...props}>
      {children}
    </button>
  );
}
