import { Link, useRouterState } from "@tanstack/react-router";
import {
  Search,
  Settings,
  Plus,
  Users,
  MessageSquare,
  Bell,
  User,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { UserAvatar } from "./user-avatar";
import { Logo } from "./logo";
import { cn } from "@/lib/utils";
import axios from "axios";
import { useEffect, useState } from "react";

type Props = {
  activeChatId: string;
  onSelectChat: (id: string) => void;
  onClose?: () => void;
};

export function ChatSidebar({
  activeChatId,
  onSelectChat,
  onClose,
}: Props) {
  const pathname = useRouterState({
    select: (r) => r.location.pathname,
  });

  const [chats, setChats] = useState<any[]>([]);

  useEffect(() => {
    const fetchChats = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await axios.get(
          "http://localhost:8000/api/chat",
          {
            headers: {
              Authorization: "Bearer " + token,
            },
          }
        );

        console.log("Chats:", response.data);
        setChats(response.data);
      } catch (error) {
        console.log("Chat fetch error:", error);
      }
    };

    fetchChats();
  }, []);

  const directs = chats;
  const groups: any[] = [];

  return (
    <aside className="flex h-full w-full flex-col bg-sidebar text-sidebar-foreground border-r border-sidebar-border">
      {/* Top */}
      <div className="flex items-center justify-between px-4 pt-4 pb-3">
        <Logo />

        <div className="flex items-center gap-1">
          <Button
            size="icon"
            variant="ghost"
            className="h-8 w-8 rounded-lg"
            asChild
          >
            <Link to="/notifications">
              <Bell className="h-4 w-4" />
            </Link>
          </Button>

          <Button
            size="icon"
            variant="ghost"
            className="h-8 w-8 rounded-lg"
          >
            <Plus className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Search */}
      <div className="px-4 pb-3">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />

          <Input
            placeholder="Search chats..."
            className="pl-9 h-10 bg-sidebar-accent border-transparent"
          />
        </div>
      </div>

      {/* Chat List */}
      <div className="flex-1 overflow-y-auto px-2 pb-2">
        <SectionLabel>
          Direct Messages
        </SectionLabel>

        <ul className="space-y-1">
          {directs.map((chat: any) => (
            <ChatRow
              key={chat._id}
              chat={chat}
              active={chat._id === activeChatId}
              onClick={() => {
                onSelectChat(chat._id);
                onClose?.();
              }}
            />
          ))}
        </ul>

        {groups.length > 0 && (
          <>
            <SectionLabel className="mt-4 flex items-center gap-2">
              <Users className="h-3 w-3" />
              Groups
            </SectionLabel>

            <ul className="space-y-1">
              {groups.map((chat: any) => (
                <ChatRow
                  key={chat._id}
                  chat={chat}
                  active={chat._id === activeChatId}
                  onClick={() => {
                    onSelectChat(chat._id);
                    onClose?.();
                  }}
                />
              ))}
            </ul>
          </>
        )}
      </div>

      {/* Bottom */}
      <div className="border-t border-sidebar-border p-3">
        <div className="flex items-center gap-3 rounded-xl p-2">
          <UserAvatar initials="YO" online />

          <div className="flex-1 min-w-0">
            <div className="text-sm font-medium">
              You
            </div>

            <div className="text-xs text-muted-foreground">
              Online
            </div>
          </div>

          <Button
            size="icon"
            variant="ghost"
            className="h-8 w-8 rounded-lg"
            asChild
          >
            <Link to="/settings">
              <Settings className="h-4 w-4" />
            </Link>
          </Button>
        </div>

        <nav className="mt-2 grid grid-cols-3 gap-1 text-[10px]">
          <NavTab
            to="/chat"
            label="Chats"
            icon={MessageSquare}
            active={pathname.startsWith("/chat")}
          />

          <NavTab
            to="/profile"
            label="Profile"
            icon={User}
            active={pathname === "/profile"}
          />

          <NavTab
            to="/settings"
            label="Settings"
            icon={Settings}
            active={pathname === "/settings"}
          />
        </nav>
      </div>
    </aside>
  );
}

function SectionLabel({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "px-3 pt-3 pb-1 text-[11px] uppercase tracking-wider text-muted-foreground font-medium",
        className
      )}
    >
      {children}
    </div>
  );
}

function NavTab({
  to,
  label,
  icon: Icon,
  active,
}: {
  to: string;
  label: string;
  icon: any;
  active?: boolean;
}) {
  return (
    <Link
      to={to}
      className={cn(
        "flex flex-col items-center gap-1 py-2 rounded-lg transition-colors",
        active
          ? "bg-sidebar-accent text-foreground"
          : "text-muted-foreground hover:text-foreground"
      )}
    >
      <Icon className="h-4 w-4" />
      {label}
    </Link>
  );
}

function ChatRow({
  chat,
  active,
  onClick,
}: {
  chat: any;
  active?: boolean;
  onClick?: () => void;
}) {
  const userData = localStorage.getItem("user");
const currentUser = JSON.parse(
  localStorage.getItem("user") || "{}"
);

const otherUser =
  chat.users?.find(
    (user: any) =>
      user._id !== currentUser.id
  ) || chat.users?.[0];

  return (
    <li>
      <button
        onClick={onClick}
        className={cn(
          "w-full flex items-center gap-3 px-2.5 py-2 rounded-xl text-left transition-all",
          active
            ? "bg-gradient-to-r from-primary/15 to-transparent ring-1 ring-primary/20"
            : "hover:bg-sidebar-accent"
        )}
      >
        <UserAvatar
          initials={
            otherUser?.name
              ?.slice(0, 2)
              .toUpperCase() || "U"
          }
          online
          gradient
        />

        <div className="flex-1 min-w-0">
          <div className="text-sm font-medium truncate">
            {otherUser?.name || "User"}
          </div>

          <div className="text-xs text-muted-foreground truncate">
            {chat.latestMessage?.content ||
              "Start chatting"}
          </div>
        </div>
      </button>
    </li>
  );
}