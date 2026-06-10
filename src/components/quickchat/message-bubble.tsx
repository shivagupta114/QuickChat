import { motion } from "motion/react";
import { Check, CheckCheck, FileText, Play, Reply } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Message } from "@/lib/mock-data";

export function MessageBubble({ message }: { message: Message }) {
  const isMe = message.sender === "me";

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className={cn("flex w-full gap-2", isMe ? "justify-end" : "justify-start")}
    >
      <div className={cn("max-w-[78%] sm:max-w-[62%] group", isMe && "items-end")}>
        {message.replyTo && (
          <div className={cn(
            "mb-1 text-xs rounded-lg border-l-2 border-primary/70 bg-secondary/60 px-3 py-1.5",
            isMe ? "ml-auto" : ""
          )}>
            <div className="font-medium text-primary">{message.replyTo.author}</div>
            <div className="text-muted-foreground truncate">{message.replyTo.text}</div>
          </div>
        )}
        <div
          className={cn(
            "relative rounded-2xl px-4 py-2.5 text-sm shadow-sm",
            isMe
              ? "bg-gradient-brand text-primary-foreground rounded-br-md"
              : "bg-secondary text-foreground rounded-bl-md",
          )}
        >
          {message.type === "text" && <p className="whitespace-pre-wrap leading-relaxed">{message.text}</p>}

          {message.type === "image" && (
            <div className="-mx-2 -my-1.5">
              <div className="aspect-video w-72 max-w-full rounded-xl bg-gradient-to-br from-violet-500/30 via-sky-500/20 to-emerald-500/20 grid place-items-center text-xs text-foreground/70">
                Image preview
              </div>
            </div>
          )}

          {message.type === "file" && (
            <div className="flex items-center gap-3 min-w-[220px]">
              <div className="h-10 w-10 rounded-lg bg-background/30 grid place-items-center">
                <FileText className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <div className="font-medium truncate">{message.fileName}</div>
                <div className={cn("text-xs", isMe ? "text-primary-foreground/70" : "text-muted-foreground")}>{message.fileSize}</div>
              </div>
            </div>
          )}

          {message.type === "voice" && (
            <div className="flex items-center gap-3 min-w-[200px]">
              <button className="h-9 w-9 rounded-full bg-background/30 grid place-items-center">
                <Play className="h-4 w-4" />
              </button>
              <div className="flex-1 h-1.5 rounded-full bg-background/30 overflow-hidden">
                <div className="h-full w-1/3 bg-white/80 rounded-full" />
              </div>
              <span className="text-xs">{message.voiceDuration}</span>
            </div>
          )}

          <div className={cn("mt-1 flex items-center gap-1 text-[10px]", isMe ? "text-primary-foreground/70 justify-end" : "text-muted-foreground")}>
            <span>{message.time}</span>
            {isMe && message.status === "seen" && <CheckCheck className="h-3 w-3 text-sky-300" />}
            {isMe && message.status === "delivered" && <CheckCheck className="h-3 w-3" />}
            {isMe && message.status === "sent" && <Check className="h-3 w-3" />}
          </div>

          <button className={cn(
            "absolute -top-3 opacity-0 group-hover:opacity-100 transition-opacity",
            "h-7 w-7 rounded-full bg-card border grid place-items-center",
            isMe ? "-left-9" : "-right-9"
          )}>
            <Reply className="h-3.5 w-3.5" />
          </button>
        </div>

        {message.reactions && message.reactions.length > 0 && (
          <div className={cn("mt-1 flex gap-1", isMe ? "justify-end" : "justify-start")}>
            {message.reactions.map((r, i) => (
              <span key={i} className="text-xs px-2 py-0.5 rounded-full bg-secondary border">
                {r} 1
              </span>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
}
