import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Camera, Github, Globe, Linkedin, Mail, MapPin, Twitter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { UserAvatar } from "@/components/quickchat/user-avatar";

export const Route = createFileRoute("/profile")({
  head: () => ({ meta: [{ title: "Profile · QuickChat" }] }),
  component: ProfilePage,
});

function ProfilePage() {
  return (
    <div className="min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6">
        <Button variant="ghost" size="sm" asChild className="mb-4"><Link to="/chat"><ArrowLeft className="h-4 w-4 mr-1" /> Back to chats</Link></Button>

        <div className="rounded-3xl glass-strong overflow-hidden">
          <div className="h-40 sm:h-56 relative bg-gradient-brand">
            <div className="absolute inset-0 opacity-30" style={{ backgroundImage: "var(--gradient-glow)" }} />
            <button className="absolute top-4 right-4 h-9 px-3 rounded-full glass text-xs font-medium inline-flex items-center gap-1.5">
              <Camera className="h-3.5 w-3.5" /> Change cover
            </button>
          </div>
          <div className="px-6 sm:px-10 pb-8 -mt-12 sm:-mt-14">
            <div className="flex flex-col sm:flex-row sm:items-end gap-4">
              <div className="relative">
                <UserAvatar initials="YO" size="xl" className="ring-4 ring-card rounded-full" />
                <button className="absolute bottom-1 right-1 h-7 w-7 rounded-full bg-card border grid place-items-center"><Camera className="h-3.5 w-3.5" /></button>
              </div>
              <div className="flex-1">
                <h1 className="font-display text-2xl font-bold">Ada Lovelace</h1>
                <p className="text-sm text-muted-foreground">Product designer · QuickChat team</p>
              </div>
              <Button className="bg-gradient-brand text-primary-foreground shadow-glow">Save changes</Button>
            </div>

            <div className="mt-8 grid sm:grid-cols-2 gap-5">
              <Field label="Display name" defaultValue="Ada Lovelace" />
              <Field label="Username" defaultValue="@ada" />
              <Field label="Email" defaultValue="ada@quickchat.app" type="email" />
              <Field label="Location" defaultValue="London, UK" icon={MapPin} />
              <div className="sm:col-span-2 space-y-1.5">
                <Label>Bio</Label>
                <Textarea rows={3} defaultValue="Designing calm tools for loud teams. Coffee → pixels → ship." className="resize-none" />
              </div>
            </div>

            <h2 className="mt-10 font-display text-lg font-semibold">Social links</h2>
            <div className="mt-3 grid sm:grid-cols-2 gap-3">
              <SocialField icon={Globe} placeholder="https://yoursite.com" />
              <SocialField icon={Twitter} placeholder="@handle" />
              <SocialField icon={Github} placeholder="github.com/you" />
              <SocialField icon={Linkedin} placeholder="linkedin.com/in/you" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Field({ label, defaultValue, type = "text", icon: Icon }: { label: string; defaultValue?: string; type?: string; icon?: any }) {
  return (
    <div className="space-y-1.5">
      <Label>{label}</Label>
      <div className="relative">
        {Icon && <Icon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />}
        <Input type={type} defaultValue={defaultValue} className={Icon ? "pl-9 h-11" : "h-11"} />
      </div>
    </div>
  );
}

function SocialField({ icon: Icon, placeholder }: { icon: any; placeholder: string }) {
  return (
    <div className="relative">
      <Icon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
      <Input placeholder={placeholder} className="pl-9 h-11" />
    </div>
  );
}
