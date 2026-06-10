import { Bell, FileText, Image, LogOut, Shield, Users, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { UserAvatar } from "./user-avatar";
import { chats, sharedFiles, sharedMedia, groupMembers } from "@/lib/mock-data";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export function ChatInfoPanel({ chatId, onClose }: { chatId: string; onClose?: () => void }) {
  const chat = chats.find((c) => c.id === chatId) ?? chats[0];

  return (
    <aside className="flex h-full w-full flex-col bg-sidebar text-sidebar-foreground border-l border-sidebar-border">
      <div className="flex items-center justify-between p-4 border-b border-sidebar-border">
        <div className="font-semibold">Details</div>
        <Button size="icon" variant="ghost" className="h-8 w-8" onClick={onClose}><X className="h-4 w-4" /></Button>
      </div>

      <div className="flex flex-col items-center text-center p-6 border-b border-sidebar-border">
        <UserAvatar initials={chat.avatar} online={chat.online} size="xl" gradient={!chat.isGroup} />
        <h2 className="mt-4 font-display text-xl font-semibold">{chat.name}</h2>
        <p className="text-sm text-muted-foreground">{chat.isGroup ? `${groupMembers.length} members` : chat.online ? "Online" : "Last seen recently"}</p>
        <div className="mt-4 grid grid-cols-3 gap-2 w-full max-w-xs">
          <QuickAction icon={Bell} label="Mute" />
          <QuickAction icon={Shield} label="Encrypt" />
          <QuickAction icon={LogOut} label="Leave" />
        </div>
      </div>

      <Tabs defaultValue="media" className="flex-1 flex flex-col min-h-0">
        <TabsList className="mx-4 mt-3 grid grid-cols-3 bg-sidebar-accent">
          <TabsTrigger value="media">Media</TabsTrigger>
          <TabsTrigger value="files">Files</TabsTrigger>
          <TabsTrigger value="members">{chat.isGroup ? "Members" : "Links"}</TabsTrigger>
        </TabsList>

        <div className="flex-1 overflow-y-auto scrollbar-thin px-4 py-4">
          <TabsContent value="media" className="mt-0">
            <div className="grid grid-cols-3 gap-2">
              {sharedMedia.map((m, i) => (
                <div key={m} className="aspect-square rounded-lg bg-gradient-to-br from-violet-500/40 via-sky-500/30 to-emerald-500/30 hover:opacity-80 transition cursor-pointer grid place-items-center">
                  <Image className="h-5 w-5 text-white/70" />
                </div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="files" className="mt-0 space-y-2">
            {sharedFiles.map((f) => (
              <div key={f.name} className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-sidebar-accent transition-colors">
                <div className="h-10 w-10 rounded-lg bg-secondary grid place-items-center">
                  <FileText className="h-5 w-5 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium truncate">{f.name}</div>
                  <div className="text-xs text-muted-foreground">{f.size} · {f.date}</div>
                </div>
              </div>
            ))}
          </TabsContent>

          <TabsContent value="members" className="mt-0 space-y-1">
            {(chat.isGroup ? groupMembers : groupMembers.slice(0, 1)).map((m) => (
              <div key={m.name} className="flex items-center gap-3 p-2 rounded-xl hover:bg-sidebar-accent transition-colors">
                <UserAvatar initials={m.avatar} online={m.online} size="sm" />
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium truncate">{m.name}</div>
                  <div className="text-xs text-muted-foreground">{m.role}</div>
                </div>
              </div>
            ))}
          </TabsContent>
        </div>
      </Tabs>
    </aside>
  );
}

function QuickAction({ icon: Icon, label }: { icon: any; label: string }) {
  return (
    <button className="flex flex-col items-center gap-1 p-2 rounded-xl bg-sidebar-accent hover:bg-secondary transition-colors">
      <Icon className="h-4 w-4 text-primary" />
      <span className="text-[11px]">{label}</span>
    </button>
  );
}
