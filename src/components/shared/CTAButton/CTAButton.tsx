import Link from "next/link";
import { forwardRef } from "react";
import { cn } from "@/lib/utils";

type CTASize = "sm" | "md" | "lg" | "xl";
type CTAVariant = "primary" | "secondary" | "ghost";

type CommonProps = {
  size?: CTASize;
  variant?: CTAVariant;
  fullWidth?: boolean;
  leadingIcon?: React.ReactNode;
  trailingIcon?: React.ReactNode;
  className?: string;
  children: React.ReactNode;
  loading?: boolean;
};

type AsButton = CommonProps &
  Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, keyof CommonProps> & {
    href?: undefined;
  };

type AsLink = CommonProps &
  Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, keyof CommonProps> & {
    href: string;
  };

type CTAButtonProps = AsButton | AsLink;

const sizeStyles: Record<CTASize, string> = {
  sm: "h-10 px-6 text-[15px]",
  md: "h-12 px-8 text-base",
  lg: "h-14 px-10 text-[17px]",
  xl: "h-16 px-10 text-[17px]",
};

const iconSizeStyles: Record<CTASize, string> = {
  sm: "[&_svg]:h-[18px] [&_svg]:w-[18px]",
  md: "[&_svg]:h-5 [&_svg]:w-5",
  lg: "[&_svg]:h-5 [&_svg]:w-5",
  xl: "[&_svg]:h-6 [&_svg]:w-6",
};

const variantStyles: Record<CTAVariant, string> = {
  primary: [
    "bg-clay-500 text-cream-base",
    "shadow-[var(--shadow-cta-rest)]",
    "hover:bg-clay-600 hover:-translate-y-[1px] hover:shadow-[var(--shadow-cta-hover)]",
    "active:translate-y-0 active:bg-clay-700",
  ].join(" "),
  secondary: [
    "bg-cream-base text-ink-900 border border-sage-300",
    "shadow-[var(--shadow-xs)]",
    "hover:border-sage-500 hover:bg-sage-50",
    "active:bg-sage-100",
  ].join(" "),
  ghost: [
    "bg-transparent text-ink-900 border border-transparent",
    "hover:bg-cream-raised",
  ].join(" "),
};

const baseStyles = [
  "inline-flex items-center justify-center gap-2.5",
  "rounded-full font-medium leading-none whitespace-nowrap",
  "transition-[background-color,color,border-color,box-shadow,transform] duration-[180ms] ease-[cubic-bezier(0.4,0,0.2,1)]",
  "active:scale-[0.98]",
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage-500 focus-visible:ring-offset-2 focus-visible:ring-offset-cream-base",
  "disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:hover:shadow-[var(--shadow-cta-rest)]",
  "select-none",
].join(" ");

export const CTAButton = forwardRef<
  HTMLButtonElement | HTMLAnchorElement,
  CTAButtonProps
>(function CTAButton(
  {
    size = "md",
    variant = "primary",
    fullWidth = false,
    leadingIcon,
    trailingIcon,
    className,
    children,
    loading = false,
    ...rest
  },
  ref,
) {
  const classes = cn(
    baseStyles,
    sizeStyles[size],
    iconSizeStyles[size],
    variantStyles[variant],
    fullWidth && "w-full",
    loading && "cursor-wait opacity-80 pointer-events-none",
    className,
  );

  const spinner = (
    <svg className="animate-spin -ml-1 mr-0.5 h-5 w-5 text-current shrink-0" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" aria-hidden="true">
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
    </svg>
  );

  const content = (
    <>
      {loading ? (
        <span className="inline-flex shrink-0 items-center justify-center">
          {spinner}
        </span>
      ) : leadingIcon ? (
        <span className="inline-flex shrink-0 items-center justify-center">
          {leadingIcon}
        </span>
      ) : null}
      <span>{children}</span>
      {trailingIcon && !loading ? (
        <span className="inline-flex shrink-0 items-center justify-center transition-transform duration-[180ms] ease-[cubic-bezier(0.4,0,0.2,1)] group-hover:translate-x-[2px]">
          {trailingIcon}
        </span>
      ) : null}
    </>
  );

  if ("href" in rest && rest.href) {
    const { href, ...anchorRest } = rest;
    return (
      <Link
        ref={ref as React.Ref<HTMLAnchorElement>}
        href={loading ? "#" : href}
        className={cn(classes, "group")}
        onClick={(e) => {
          if (loading) {
            e.preventDefault();
            return;
          }
          if (anchorRest.onClick) {
            anchorRest.onClick(e);
          }
        }}
        {...anchorRest}
      >
        {content}
      </Link>
    );
  }

  const { type = "button", disabled, ...buttonRest } = rest as AsButton;
  return (
    <button
      ref={ref as React.Ref<HTMLButtonElement>}
      type={type}
      disabled={loading || disabled}
      className={cn(classes, "group")}
      {...buttonRest}
    >
      {content}
    </button>
  );
});
