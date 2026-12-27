import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 whitespace-nowrap rounded-md border px-2 py-0.5 text-[11px] font-medium transition-colors",
  {
    variants: {
      variant: {
        default: "border-transparent bg-adm-primary text-adm-primary-fg",
        secondary: "border-transparent bg-adm-muted text-adm-secondary-fg",
        outline: "border-adm-border text-adm-fg",
        success: "border-emerald-500/25 bg-emerald-500/12 text-emerald-600",
        warning: "border-amber-500/30 bg-amber-500/12 text-amber-600",
        info: "border-blue-500/25 bg-blue-500/12 text-blue-500",
        destructive: "border-red-500/25 bg-red-500/12 text-red-500",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}
