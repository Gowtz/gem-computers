import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-adm-ring focus-visible:ring-offset-2 focus-visible:ring-offset-adm-bg disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default:
          "bg-adm-primary text-adm-primary-fg shadow-xs hover:opacity-90",
        destructive:
          "bg-adm-destructive text-adm-destructive-fg shadow-xs hover:opacity-90",
        outline:
          "border border-adm-input bg-adm-bg text-adm-fg shadow-xs hover:bg-adm-muted",
        secondary:
          "bg-adm-secondary text-adm-secondary-fg hover:bg-adm-muted/80",
        ghost: "text-adm-muted-fg hover:bg-adm-muted hover:text-adm-fg",
        success: "bg-[#16a34a] text-white shadow-xs hover:bg-[#15803d]",
      },
      size: {
        default: "h-9 px-4 py-2",
        sm: "h-8 rounded-md px-3 text-xs",
        lg: "h-10 rounded-md px-6",
        icon: "h-8 w-8",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => (
    <button
      ref={ref}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
);
Button.displayName = "Button";

export { buttonVariants };
