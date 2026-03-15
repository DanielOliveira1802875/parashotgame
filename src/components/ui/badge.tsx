import { cn } from "../../lib/utils";

type BadgeVariant = "sun" | "mint" | "sky" | "peach";

const variantClasses: Record<BadgeVariant, string> = {
  sun: "bg-[#ffe49f] text-[#735300]",
  mint: "bg-[#dff3e9] text-[#256351]",
  sky: "bg-[#dcecff] text-[#25507a]",
  peach: "bg-[#ffd8c9] text-[#8b4b2d]",
};

export function Badge({
  children,
  variant = "sun",
  className,
}: {
  children: React.ReactNode;
  variant?: BadgeVariant;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-3 py-1 text-xs font-extrabold uppercase tracking-[0.14em]",
        variantClasses[variant],
        className,
      )}
    >
      {children}
    </span>
  );
}
