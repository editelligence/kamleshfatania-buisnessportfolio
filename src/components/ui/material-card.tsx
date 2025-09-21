import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const materialCardVariants = cva(
  "rounded-lg border bg-card text-card-foreground material-transition",
  {
    variants: {
      elevation: {
        1: "elevation-1 hover:elevation-2",
        2: "elevation-2 hover:elevation-3",
        3: "elevation-3 hover:elevation-4",
        4: "elevation-4 hover:elevation-5",
      },
    },
    defaultVariants: {
      elevation: 2,
    },
  }
);

export interface MaterialCardProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof materialCardVariants> {}

const MaterialCard = React.forwardRef<HTMLDivElement, MaterialCardProps>(
  ({ className, elevation, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(materialCardVariants({ elevation, className }))}
      {...props}
    />
  )
);
MaterialCard.displayName = "MaterialCard";

const MaterialCardHeader = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("flex flex-col space-y-1.5 p-6", className)}
    {...props}
  />
));
MaterialCardHeader.displayName = "MaterialCardHeader";

const MaterialCardTitle = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(({ className, ...props }, ref) => (
  <h3
    ref={ref}
    className={cn("material-headline-6 font-semibold leading-none tracking-tight", className)}
    {...props}
  />
));
MaterialCardTitle.displayName = "MaterialCardTitle";

const MaterialCardDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
  <p
    ref={ref}
    className={cn("material-body-2 text-muted-foreground", className)}
    {...props}
  />
));
MaterialCardDescription.displayName = "MaterialCardDescription";

const MaterialCardContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("p-6 pt-0", className)} {...props} />
));
MaterialCardContent.displayName = "MaterialCardContent";

const MaterialCardFooter = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("flex items-center p-6 pt-0", className)}
    {...props}
  />
));
MaterialCardFooter.displayName = "MaterialCardFooter";

export {
  MaterialCard,
  MaterialCardHeader,
  MaterialCardFooter,
  MaterialCardTitle,
  MaterialCardDescription,
  MaterialCardContent,
};