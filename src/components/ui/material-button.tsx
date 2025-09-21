import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const materialButtonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 material-transition material-ripple",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground hover:bg-primary-variant elevation-2 hover:elevation-3",
        destructive:
          "bg-destructive text-destructive-foreground hover:bg-destructive/90 elevation-2 hover:elevation-3",
        outline:
          "border border-input bg-surface hover:bg-muted hover:text-accent-foreground elevation-1 hover:elevation-2",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-secondary-variant elevation-2 hover:elevation-3",
        ghost: "hover:bg-muted hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:underline",
        fab: "rounded-full bg-secondary text-secondary-foreground hover:bg-secondary-variant elevation-3 hover:elevation-4 aspect-square",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 rounded-md px-3",
        lg: "h-11 rounded-md px-8",
        icon: "h-10 w-10",
        fab: "h-14 w-14",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface MaterialButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof materialButtonVariants> {
  asChild?: boolean;
}

const MaterialButton = React.forwardRef<HTMLButtonElement, MaterialButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(materialButtonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
MaterialButton.displayName = "MaterialButton";

export { MaterialButton, materialButtonVariants };