import { cva, type VariantProps } from "class-variance-authority";
import type { ButtonHTMLAttributes } from "react";
import { cn } from "../../lib/utils";

const buttonVariants = cva(
  [
    "inline-flex items-center justify-center",
    "rounded-lg",
    "cursor-pointer",
    "font-medium",
    "transition-all duration-300",
    "focus:outline-none",
    "focus:ring-1",
    "focus:ring-border/50",
    "disabled:opacity-50",
    "disabled:cursor-not-allowed",
    "disabled:hover:scale-100",
    "disabled:cursor-auto",
  ],
  {
    variants: {
      variant: {
        primary: "bg-primary text-text hover:bg-primary-hover cursor-pointer hover:scale-105",
        secondary: "bg-secondary text-text",
        outline:
          "border border-border bg-transparent text-text hover:bg-surface-hover",
        ghost: "bg-transparent text-text hover:bg-surface-hover",
      },

      size: {
        sm: "px-3 py-2 text-sm",
        md: "px-5 py-2.5 text-sm",
        lg: "px-6 py-3 text-base",
      },

      fullWidth: {
        true: "w-full",
      },
    },

    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  },
);

interface ButtonProps
  extends
    ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export default function Button({
  variant,
  size,
  fullWidth,
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(buttonVariants({ variant, size, fullWidth }), className)}
      {...props}
    >
      {children}
    </button>
  );
}
