import { MessageSquareOff } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { motion } from "motion/react";

type Props = {
  icon?: LucideIcon;
  title: string;
  description?: string;
  action?: React.ReactNode;
};

export function EmptyState({ icon: Icon = MessageSquareOff, title, description, action }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center justify-center text-center py-16 px-6"
    >
      <div className="relative mb-5">
        <div className="absolute inset-0 blur-2xl bg-gradient-brand opacity-30 rounded-full" />
        <div className="relative h-16 w-16 rounded-2xl glass grid place-items-center">
          <Icon className="h-7 w-7 text-primary" />
        </div>
      </div>
      <h3 className="font-display text-lg font-semibold">{title}</h3>
      {description && <p className="mt-1 text-sm text-muted-foreground max-w-sm">{description}</p>}
      {action && <div className="mt-5">{action}</div>}
    </motion.div>
  );
}
