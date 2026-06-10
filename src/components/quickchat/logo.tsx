import { Link } from "@tanstack/react-router";
import { MessageCircleHeart } from "lucide-react";
import { cn } from "@/lib/utils";

export function Logo({ className, withText = true }: { className?: string; withText?: boolean }) {
  return (
    <Link to="/" className={cn("flex items-center gap-2", className)}>
      <div className="relative h-9 w-9 rounded-xl bg-gradient-brand grid place-items-center shadow-glow">
        <MessageCircleHeart className="h-5 w-5 text-primary-foreground" />
      </div>
      {withText && (
        <span className="font-display font-bold text-lg tracking-tight">
          Quick<span className="text-gradient">Chat</span>
        </span>
      )}
    </Link>
  );
}
