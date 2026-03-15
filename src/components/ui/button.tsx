import * as React from "react";
import { cn } from "../../lib/utils";

type ButtonVariant = "default" | "secondary" | "ghost";
type ButtonSize = "default" | "sm" | "lg";

export function buttonVariants({
  variant = "default",
  size = "default",
  className,
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
} = {}) {
  return cn(
    "inline-flex items-center justify-center gap-2 rounded-full font-body text-sm font-extrabold transition duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-60",
    variant === "default" &&
      "bg-primary px-5 text-primary-foreground shadow-floaty hover:-translate-y-0.5 hover:brightness-[1.03]",
    variant === "secondary" &&
      "bg-secondary px-5 text-secondary-foreground shadow-soft hover:-translate-y-0.5 hover:bg-[#ffe7a5]",
    variant === "ghost" &&
      "bg-white/75 px-4 text-foreground shadow-soft hover:bg-white",
    size === "default" && "h-11",
    size === "sm" && "h-9 px-4 text-xs",
    size === "lg" && "h-12 px-6 text-base",
    className,
  );
}

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => (
    <button
      ref={ref}
      className={buttonVariants({ variant, size, className })}
      {...props}
    />
  ),
);

Button.displayName = "Button";

export { Button };
