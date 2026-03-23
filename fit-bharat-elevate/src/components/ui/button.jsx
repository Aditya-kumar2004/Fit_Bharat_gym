import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva } from "class-variance-authority";

import { cn } from "@/lib/utils";import { jsx as _jsx } from "react/jsx-runtime";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-semibold ring-offset-background transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 uppercase tracking-wider",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90",
        destructive:
        "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        outline:
        "border border-input bg-background hover:bg-accent hover:text-accent-foreground",
        secondary:
        "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:underline",
        // Hero buttons
        hero: "bg-primary text-primary-foreground font-bold hover:bg-primary/90 hover:shadow-[0_0_30px_hsla(0,85%,55%,0.5)] hover:-translate-y-1 transition-all duration-300",
        heroOutline: "border-2 border-foreground/30 bg-transparent text-foreground font-bold hover:border-primary hover:text-primary hover:-translate-y-1 transition-all duration-300",
        // Glow variant
        glow: "bg-primary text-primary-foreground font-bold animate-pulse-glow hover:shadow-[0_0_40px_hsla(0,85%,55%,0.6)] hover:-translate-y-1"
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 rounded-md px-3",
        lg: "h-12 rounded-md px-8 text-base",
        xl: "h-14 rounded-lg px-10 text-lg",
        icon: "h-10 w-10"
      }
    },
    defaultVariants: {
      variant: "default",
      size: "default"
    }
  }
);







const Button = /*#__PURE__*/React.forwardRef(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (/*#__PURE__*/
      _jsx(Comp, {
        className: cn(buttonVariants({ variant, size, className })),
        ref: ref, ...
        props }
      ));

  }
);
Button.displayName = "Button";

export { Button, buttonVariants };