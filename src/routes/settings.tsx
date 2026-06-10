import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Bell, Lock, Moon, Palette, ShieldCheck, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { useState } from "react";

export const Route = createFileRoute("/settings")({
  head: () => ({ meta: [{ title: "Settings · QuickChat" }] }),
  component: SettingsPage,
});

const sections = [
  { id: "account", label: "Account", icon: User },
  { id: "privacy", label: "Privacy", icon: Lock },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "theme", label: "Appearance", icon: Palette },
  { id: "security", label: "Security", icon: ShieldCheck },
];

function SettingsPage() {
  const [active, setActive] = useState("account");

  return (
    <div className="min-h-screen">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6">
        <Button variant="ghost" size="sm" asChild className="mb-4"><Link to="/chat"><ArrowLeft className="h-4 w-4 mr-1" /> Back</Link></Button>
        <h1 className="font-display text-3xl font-bold">Settings</h1>
        <p className="text-sm text-muted-foreground mt-1">Manage your account and preferences</p>

        <div className="mt-8 grid md:grid-cols-[220px_1fr] gap-6">
          <nav className="space-y-1">
            {sections.map((s) => (
              <button
                key={s.id}
                onClick={() => setActive(s.id)}
                className={cn(
                  "w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-left transition-colors",
                  active === s.id ? "bg-gradient-to-r from-primary/15 to-transparent ring-1 ring-primary/20 text-foreground" : "text-muted-foreground hover:bg-secondary"
                )}
              >
                <s.icon className="h-4 w-4" /> {s.label}
              </button>
            ))}
          </nav>

          <div className="space-y-4">
            {active === "account" && (
              <SettingsCard title="Account" desc="Update your account information">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5"><Label>Display name</Label><Input defaultValue="Ada Lovelace" /></div>
                  <div className="space-y-1.5"><Label>Email</Label><Input defaultValue="ada@quickchat.app" /></div>
                </div>
              </SettingsCard>
            )}
            {active === "privacy" && (
              <SettingsCard title="Privacy" desc="Control who can see your activity">
                <Toggle label="Show online status" desc="Friends will see when you're online" defaultChecked />
                <Toggle label="Read receipts" desc="Let others know when you've read messages" defaultChecked />
                <Toggle label="Allow friend requests from everyone" />
              </SettingsCard>
            )}
            {active === "notifications" && (
              <SettingsCard title="Notifications" desc="Choose what you want to be notified about">
                <Toggle label="Push notifications" defaultChecked />
                <Toggle label="Email digests" desc="Weekly summary of activity" />
                <Toggle label="Mentions only" desc="Only notify when you're mentioned" defaultChecked />
              </SettingsCard>
            )}
            {active === "theme" && (
              <SettingsCard title="Appearance" desc="Customize how QuickChat looks">
                <Toggle label="Dark mode" desc="Recommended" defaultChecked icon={Moon} />
                <div className="pt-2">
                  <Label className="mb-2 block">Accent color</Label>
                  <div className="flex gap-2">
                    {["bg-violet-500", "bg-sky-500", "bg-emerald-500", "bg-rose-500", "bg-amber-500"].map(c => (
                      <button key={c} className={cn("h-8 w-8 rounded-full ring-2 ring-offset-2 ring-offset-card", c, c === "bg-violet-500" ? "ring-primary" : "ring-transparent")} />
                    ))}
                  </div>
                </div>
              </SettingsCard>
            )}
            {active === "security" && (
              <SettingsCard title="Security" desc="Keep your account secure">
                <Toggle label="Two-factor authentication" desc="Extra security with an authenticator app" />
                <Toggle label="Login alerts" desc="Get notified of new sign-ins" defaultChecked />
                <Button variant="outline" className="w-full sm:w-auto">Change password</Button>
                <Button variant="destructive" className="w-full sm:w-auto">Delete account</Button>
              </SettingsCard>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function SettingsCard({ title, desc, children }: { title: string; desc?: string; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl glass-strong p-6">
      <h2 className="font-display text-lg font-semibold">{title}</h2>
      {desc && <p className="text-sm text-muted-foreground">{desc}</p>}
      <div className="mt-5 space-y-4">{children}</div>
    </div>
  );
}

function Toggle({ label, desc, defaultChecked, icon: Icon }: { label: string; desc?: string; defaultChecked?: boolean; icon?: any }) {
  return (
    <div className="flex items-center justify-between gap-4 py-2">
      <div className="flex items-start gap-3 min-w-0">
        {Icon && <div className="h-9 w-9 rounded-lg bg-secondary grid place-items-center shrink-0"><Icon className="h-4 w-4" /></div>}
        <div className="min-w-0">
          <div className="text-sm font-medium">{label}</div>
          {desc && <div className="text-xs text-muted-foreground">{desc}</div>}
        </div>
      </div>
      <Switch defaultChecked={defaultChecked} />
    </div>
  );
}
