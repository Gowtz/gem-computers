import * as React from "react";
import { cn } from "@/lib/utils";

export const Input = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement>
>(({ className, type, ...props }, ref) => (
  <input
    ref={ref}
    type={type}
    className={cn(
      "flex h-9 w-full rounded-md border border-adm-input bg-adm-bg px-3 py-1 text-sm text-adm-fg shadow-xs transition-colors placeholder:text-adm-muted-fg focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-adm-ring disabled:cursor-not-allowed disabled:opacity-50",
      className
    )}
    {...props}
  />
));
Input.displayName = "Input";
