import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/shared/lib/utils";

const buttonVariants = cva(
  [
    "[&_svg]:pointer-events-none [&_svg]:shrink-0",
    "inline-flex items-center justify-center gap-2 whitespace-nowrap select-none rounded-full font-semibold",
    "transition-all duration-300",
    "hover:-translate-y-px",
    "disabled:pointer-events-none disabled:opacity-50"
  ],
  {
    variants: {
      variant: {
        none: '',
        accent: [
          "relative z-0 overflow-hidden text-white",
          "before:absolute before:inset-0 before:-z-10 before:rounded-[inherit]",
          "before:bg-[image:var(--accent-gradient)] before:bg-[size:200%_200%]",
          "before:bg-[position:var(--primary-gradient-position-before)]",
          "before:transition-[background-position] before:duration-500",
          "hover:before:bg-[position:var(--primary-gradient-position-after)]",
        ],
        primary: [
          "bg-primary text-primary-foreground",
          "hover:shadow-[var(--shadow-primary-btn)]",
        ],
        secondary: [
          "border bg-secondary text-[var(--surface-secondary-btn-text)]",
          "border-[var(--surface-secondary-btn-border)]",
          "hover:bg-secondary/50 hover:shadow-[var(--shadow-secondary-btn)]",
          "hover:border-primary-foreground/20",
        ],
        ghost: [
          "rounded-2xl border border-dashed bg-transparent",
          "text-[var(--surface-ghost-btn-text)]",
          "border-[var(--surface-ghost-btn-border)]",
        ],

        link: [
          "font-normal text-[var(--surface-ghost-btn-text)]",
          "hover:text-primary hover:underline hover:translate-y-0",
        ],
      },
      size: {
        sm: "h-8 px-3 text-sm gap-1.5",
        md: "h-10 px-4 text-sm gap-2",
        lg: "h-12 px-5 text-sm gap-2",
        xl: "h-14 px-7 text-base gap-2",
        icon: "size-10 p-1",
        "icon-sm": "size-8 p-1",
        "icon-lg": "size-12 p-1",
      },
    },
    defaultVariants: {
      variant: "secondary",
      size: "md",
    },
  }
);

type ButtonProps = React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
  };

function Button({
  className,
  variant,
  size,
  asChild = false,
  type = "button",
  ...props
}: ButtonProps) {
  const Comp = asChild ? Slot : "button";

  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size }), className)}
      {...(!asChild ? { type } : {})}
      {...props}
    />
  );
}

export { Button };