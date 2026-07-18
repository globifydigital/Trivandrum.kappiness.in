import { ReactNode } from "react";
import { cn } from "@/lib/utils";

type TrustBadgeVariant = "primary" | "secondary" | "success" | "outline";

interface TrustBadgeProps {
  icon?: ReactNode;
  label: string;
  variant?: TrustBadgeVariant;
  className?: string;
}

export function TrustBadge({
  icon,
  label,
  variant = "primary",
  className,
}: TrustBadgeProps) {
  const variants = {
    primary: "bg-sage-50 border border-sage-200 text-sage-700",
    secondary: "bg-clay-50 border border-clay-200 text-clay-700",
    success: "bg-green-50 border border-green-200 text-green-700",
    outline: "bg-transparent border border-ink-200 text-ink-700",
  };

  return (
    <div
      className={cn(
        "inline-flex items-center gap-2 rounded-full px-3 py-1.5",
        "text-[13px] font-medium leading-none whitespace-nowrap",
        variants[variant],
        className
      )}
    >
      {icon && (
        <span className={cn(
          "shrink-0",
          "[&_svg]:w-4 [&_svg]:h-4",
          variant === "primary" && "[&_svg]:text-sage-600",
          variant === "secondary" && "[&_svg]:text-clay-500",
          variant === "success" && "[&_svg]:text-green-600",
          variant === "outline" && "[&_svg]:text-ink-500"
        )}>
          {icon}
        </span>
      )}
      <span>{label}</span>
    </div>
  );
}
