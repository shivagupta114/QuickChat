import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, AtSign, Bell, MessageSquare, ShieldCheck, UserPlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { UserAvatar } from "@/components/quickchat/user-avatar";
import { EmptyState } from "@/components/quickchat/empty-state";
import { notifications } from "@/lib/mock-data";
import { cn } from "@/lib/utils";
import { motion } from "motion/react";

export const Route = createFileRoute("/notifications")({
  head: () => ({ meta: [{ title: "Notifications · QuickChat" }] }),
  component: NotificationsPage,
});

const iconMap: Record<string, any> = {
  mention: AtSign, friend: UserPlus, message: MessageSquare, system: ShieldCheck,
};

function NotificationsPage() {
  return (
    <div className="min-h-screen">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-6">
        <Button variant="ghost" size="sm" asChild className="mb-4"><Link to="/chat"><ArrowLeft className="h-4 w-4 mr-1" /> Back</Link></Button>
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-display text-3xl font-bold">Notifications</h1>
            <p className="text-sm text-muted-foreground mt-1">Stay up to date with what matters</p>
          </div>
          <Button variant="outline" size="sm">Mark all read</Button>
        </div>

        {notifications.length === 0 ? (
          <EmptyState icon={Bell} title="You're all caught up" description="No new notifications right now." />
        ) : (
          <div className="mt-6 space-y-2">
            {notifications.map((n, i) => {
              const Icon = iconMap[n.type] ?? Bell;
              return (
                <motion.div
                  key={n.id}
                  initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}
                  className={cn(
                    "flex items-start gap-3 p-4 rounded-2xl border transition-colors",
                    n.unread ? "glass-strong border-primary/20" : "glass"
                  )}
                >
                  {n.type === "friend" ? (
                    <UserAvatar initials="SV" />
                  ) : (
                    <div className="h-10 w-10 rounded-xl bg-gradient-brand grid place-items-center shrink-0">
                      <Icon className="h-4 w-4 text-primary-foreground" />
                    </div>
                  )}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <h3 className="text-sm font-semibold">{n.title}</h3>
                      {n.unread && <span className="h-2 w-2 rounded-full bg-primary" />}
                    </div>
                    <p className="text-sm text-muted-foreground mt-0.5">{n.body}</p>
                    <p className="text-xs text-muted-foreground mt-1.5">{n.time} ago</p>
                    {n.type === "friend" && (
                      <div className="mt-3 flex gap-2">
                        <Button size="sm" className="bg-gradient-brand text-primary-foreground">Accept</Button>
                        <Button size="sm" variant="outline">Decline</Button>
                      </div>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
