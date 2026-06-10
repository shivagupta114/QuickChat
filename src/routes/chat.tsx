import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ChatSidebar } from "@/components/quickchat/chat-sidebar";
import { ChatPanel } from "@/components/quickchat/chat-panel";
import { ChatInfoPanel } from "@/components/quickchat/chat-info-panel";
import { AnimatePresence, motion } from "motion/react";

export const Route = createFileRoute("/chat")({
  head: () => ({ meta: [{ title: "Chats · QuickChat" }] }),
  component: ChatLayout,
});

function ChatLayout() {
  const [activeChat, setActiveChat] = useState("1");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [infoOpen, setInfoOpen] = useState(false);

  return (
    <div className="h-screen w-full flex overflow-hidden">
      {/* Desktop sidebar */}
      <div className="hidden md:flex w-80 lg:w-96 shrink-0">
        <ChatSidebar activeChatId={activeChat} onSelectChat={setActiveChat} />
      </div>

      {/* Mobile drawer sidebar */}
      <AnimatePresence>
        {sidebarOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setSidebarOpen(false)}
              className="md:hidden fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
            />
            <motion.div
              initial={{ x: "-100%" }} animate={{ x: 0 }} exit={{ x: "-100%" }}
              transition={{ type: "tween", duration: 0.25 }}
              className="md:hidden fixed inset-y-0 left-0 w-[85%] max-w-sm z-50"
            >
              <ChatSidebar activeChatId={activeChat} onSelectChat={setActiveChat} onClose={() => setSidebarOpen(false)} />
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Center chat */}
      <div className="flex-1 min-w-0">
        <ChatPanel chatId={activeChat} onOpenSidebar={() => setSidebarOpen(true)} onToggleInfo={() => setInfoOpen(v => !v)} />
      </div>

      {/* Right info panel — desktop */}
      <AnimatePresence>
        {infoOpen && (
          <motion.div
            initial={{ width: 0, opacity: 0 }} animate={{ width: 360, opacity: 1 }} exit={{ width: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="hidden lg:block shrink-0 overflow-hidden"
          >
            <div className="w-[360px] h-full">
              <ChatInfoPanel chatId={activeChat} onClose={() => setInfoOpen(false)} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Right info panel — mobile drawer */}
      <AnimatePresence>
        {infoOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setInfoOpen(false)}
              className="lg:hidden fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
            />
            <motion.div
              initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.25 }}
              className="lg:hidden fixed inset-y-0 right-0 w-[85%] max-w-sm z-50"
            >
              <ChatInfoPanel chatId={activeChat} onClose={() => setInfoOpen(false)} />
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
