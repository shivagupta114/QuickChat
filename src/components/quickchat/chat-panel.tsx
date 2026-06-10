import { useEffect, useRef, useState } from "react";
import { ArrowDown, Mic, Paperclip, Phone, Search, Send, Smile, Video, Info, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { UserAvatar } from "./user-avatar";
import { TypingIndicator } from "./typing-indicator";
import { MessageBubble } from "./message-bubble";
import { chats, messages as allMessages } from "@/lib/mock-data";
import { motion, AnimatePresence } from "motion/react";
import axios from "axios";

type Props = {
  chatId: string;
  onOpenSidebar?: () => void;
  onToggleInfo?: () => void;
};

export function ChatPanel({ chatId, onOpenSidebar, onToggleInfo }: Props) {
  const [chat, setChat] = useState<any>(null);
  const msgs = allMessages.filter((m) => m.chatId === chatId);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [showScroll, setShowScroll] = useState(false);
  const [draft, setDraft] = useState("");

useEffect(() => {
  const fetchChat = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.get(
        `http://localhost:8000/api/chat/${chatId}`,
        {
          headers: {
            Authorization: "Bearer " + token,
          },
        }
      );

      setChat(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  if (chatId) {
    fetchChat();
  }
}, [chatId]);
  return (
    <section className="flex h-full flex-col bg-background relative">
      {/* Header */}
      <header className="glass-strong sticky top-0 z-10 flex items-center gap-3 px-4 py-3 border-b">
        <Button size="icon" variant="ghost" className="md:hidden h-9 w-9" onClick={onOpenSidebar}>
          <Menu className="h-5 w-5" />
        </Button>
        <button className="flex items-center gap-3 flex-1 min-w-0 text-left" onClick={onToggleInfo}>
          <UserAvatar initials={chat.avatar} online={chat.online} gradient={!chat.isGroup} />
          <div className="min-w-0">
            <div className="font-semibold truncate">{chat?.users?.find(
  (u: any) => u.email !== localStorage.getItem("email")
)?.name || "Chat"}</div>
            <div className="text-xs text-muted-foreground">
              {chat.typing ? <span className="text-primary">typing…</span> : chat.online ? "Online" : "Last seen recently"}
            </div>
          </div>
        </button>
        <div className="flex items-center gap-1">
          <Button size="icon" variant="ghost" className="h-9 w-9 hidden sm:inline-flex"><Search className="h-4 w-4" /></Button>
          <Button size="icon" variant="ghost" className="h-9 w-9"><Phone className="h-4 w-4" /></Button>
          <Button size="icon" variant="ghost" className="h-9 w-9"><Video className="h-4 w-4" /></Button>
          <Button size="icon" variant="ghost" className="h-9 w-9" onClick={onToggleInfo}><Info className="h-4 w-4" /></Button>
        </div>
      </header>

      {/* Messages */}
      <div
        ref={scrollRef}
        onScroll={(e) => {
          const el = e.currentTarget;
          setShowScroll(el.scrollHeight - el.scrollTop - el.clientHeight > 200);
        }}
        className="flex-1 overflow-y-auto scrollbar-thin px-3 sm:px-6 py-6 space-y-4"
      >
        <DateSeparator label="Today" />
        {msgs.map((m) => <MessageBubble key={m.id} message={m} />)}
        {chat.typing && (
          <div className="flex items-end gap-2">
            <UserAvatar initials={chat.avatar} size="sm" gradient={!chat.isGroup} />
            <TypingIndicator />
          </div>
        )}
      </div>

      {/* Scroll-to-bottom */}
      <AnimatePresence>
        {showScroll && (
          <motion.button
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            onClick={() => scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" })}
            className="absolute right-6 bottom-24 h-10 w-10 rounded-full glass-strong grid place-items-center shadow-glow"
          >
            <ArrowDown className="h-4 w-4" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Composer */}
      <div className="border-t glass-strong p-3 sm:p-4">
        <div className="flex items-end gap-2">
          <Button size="icon" variant="ghost" className="h-10 w-10 shrink-0"><Smile className="h-5 w-5" /></Button>
          <Button size="icon" variant="ghost" className="h-10 w-10 shrink-0"><Paperclip className="h-5 w-5" /></Button>
          <div className="flex-1 relative">
            <textarea
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Write a message…"
              rows={1}
              className="w-full resize-none rounded-2xl bg-secondary border border-transparent focus:border-primary/30 focus:outline-none px-4 py-2.5 text-sm scrollbar-thin max-h-32"
            />
          </div>
          {draft.trim() ? (
            <Button size="icon" className="h-10 w-10 shrink-0 bg-gradient-brand text-primary-foreground shadow-glow">
              <Send className="h-4 w-4" />
            </Button>
          ) : (
            <Button size="icon" variant="ghost" className="h-10 w-10 shrink-0"><Mic className="h-5 w-5" /></Button>
          )}
        </div>
      </div>
    </section>
  );
}

function DateSeparator({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-3 my-2">
      <div className="flex-1 h-px bg-border" />
      <span className="text-[11px] uppercase tracking-wider text-muted-foreground">{label}</span>
      <div className="flex-1 h-px bg-border" />
    </div>
  );
}
