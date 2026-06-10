import { cn } from "@/lib/utils";

type Props = {
  initials: string;
  size?: "sm" | "md" | "lg" | "xl";
  online?: boolean;
  className?: string;
  gradient?: boolean;
};

const sizes = {
  sm: "h-8 w-8 text-xs",
  md: "h-10 w-10 text-sm",
  lg: "h-12 w-12 text-base",
  xl: "h-20 w-20 text-2xl",
};

export function UserAvatar({ initials, size = "md", online, className, gradient = true }: Props) {
  return (
    <div className={cn("relative shrink-0", className)}>
      <div
        className={cn(
          "flex items-center justify-center rounded-full font-semibold text-primary-foreground ring-1 ring-white/10",
          sizes[size],
          gradient ? "bg-gradient-brand" : "bg-secondary text-foreground",
        )}
      >
        {initials.slice(0, 2).toUpperCase()}
      </div>
      {online !== undefined && (
        <span
          className={cn(
            "absolute right-0 bottom-0 block rounded-full ring-2 ring-sidebar",
            size === "xl" ? "h-4 w-4" : "h-2.5 w-2.5",
            online ? "bg-emerald-400" : "bg-muted-foreground/50",
          )}
        />
      )}
    </div>
  );
}
