import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

export const buttonVariants = cva(
  "inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[2px] font-sans text-sm font-medium whitespace-nowrap transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary: "border border-ink bg-ink text-paper hover:bg-accent hover:text-ink",
        secondary:
          "border border-rule-strong bg-transparent text-ink hover:bg-paper-subtle",
        accent: "border border-ink bg-accent text-ink hover:bg-accent-hover",
        ghost: "border border-transparent bg-transparent text-ink hover:bg-paper-subtle",
        link: "min-h-0 px-0 underline decoration-rule-strong decoration-1 underline-offset-[5px] hover:decoration-ink",
      },
      size: {
        sm: "min-h-[38px] px-3.5 py-1.5 text-xs tracking-[0.02em]",
        md: "px-5 py-2.5",
        lg: "min-h-[48px] px-6 py-3 text-[15px]",
        pill: "min-h-[40px] rounded-full px-4 py-1.5 text-xs font-medium",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  },
);

export type ButtonVariantProps = VariantProps<typeof buttonVariants>;

export type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> &
  ButtonVariantProps;

export function Button({
  className,
  variant,
  size,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  );
}
