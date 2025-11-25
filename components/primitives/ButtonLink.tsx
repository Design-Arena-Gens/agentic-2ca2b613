import Link from "next/link";
import { clsx } from "clsx";

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "ghost" | "secondary";
};

export function ButtonLink({ href, children, variant = "primary" }: Props) {
  const base =
    "inline-flex items-center justify-center rounded-lg px-4 py-2 text-sm font-medium transition-colors";
  const styles = {
    primary: "bg-primary-600 text-white hover:bg-primary-700",
    secondary:
      "bg-accent text-white hover:bg-emerald-600",
    ghost:
      "border border-slate-300 text-slate-800 hover:bg-slate-100"
  } as const;
  return (
    <Link className={clsx(base, styles[variant])} href={href as any}>
      {children}
    </Link>
  );
}

