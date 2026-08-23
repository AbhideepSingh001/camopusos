import type { HTMLAttributes } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../lib/cn";

/**
 * Badge
 * -----
 * Pill-shaped status indicator. variant maps to the design system's soft
 * status colors (100 bg + 500 text/border).
 *
 * Usage: <Badge variant="success">Enrolled</Badge>
 */
const badgeVariants = cva("inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium", {
  variants: {
    variant: {
      neutral: "bg-neutral-100 text-neutral-600",
      primary: "bg-primary-50 text-primary-600",
      success: "bg-success-100 text-green-700",
      warning: "bg-warning-100 text-amber-700",
      danger: "bg-danger-100 text-red-700",
    },
  },
  defaultVariants: { variant: "neutral" },
});

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement>, VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}