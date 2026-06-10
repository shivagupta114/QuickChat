export type Chat = {
  id: string;
  name: string;
  avatar: string;
  lastMessage: string;
  time: string;
  unread: number;
  online: boolean;
  isGroup?: boolean;
  typing?: boolean;
};

export type Message = {
  id: string;
  chatId: string;
  sender: "me" | "them";
  author?: string;
  text?: string;
  time: string;
  status?: "sent" | "delivered" | "seen";
  type?: "text" | "image" | "file" | "voice";
  fileName?: string;
  fileSize?: string;
  imageUrl?: string;
  voiceDuration?: string;
  reactions?: string[];
  replyTo?: { author: string; text: string };
};

export const chats: Chat[] = [
  { id: "1", name: "Aria Nakamura", avatar: "AN", lastMessage: "Just pushed the new design 🎨", time: "2m", unread: 3, online: true, typing: true },
  { id: "2", name: "Design Team", avatar: "DT", lastMessage: "Marcus: Ship it on Friday", time: "12m", unread: 8, online: true, isGroup: true },
  { id: "3", name: "Leo Martinez", avatar: "LM", lastMessage: "Voice message", time: "1h", unread: 0, online: true },
  { id: "4", name: "Engineering", avatar: "EN", lastMessage: "Priya: PR is ready for review", time: "3h", unread: 0, online: false, isGroup: true },
  { id: "5", name: "Sasha Volkov", avatar: "SV", lastMessage: "Sounds great, let's sync tomorrow", time: "Yesterday", unread: 0, online: false },
  { id: "6", name: "Mira Chen", avatar: "MC", lastMessage: "📎 brief_v3.pdf", time: "Yesterday", unread: 0, online: true },
  { id: "7", name: "Founders Club", avatar: "FC", lastMessage: "Jonas: who's joining the demo?", time: "Mon", unread: 0, online: false, isGroup: true },
  { id: "8", name: "Noah Patel", avatar: "NP", lastMessage: "Thanks 🙏", time: "Sun", unread: 0, online: false },
];

export const messages: Message[] = [
  { id: "m1", chatId: "1", sender: "them", author: "Aria", text: "Hey! Got a minute to look at the new onboarding flow?", time: "10:24", type: "text" },
  { id: "m2", chatId: "1", sender: "me", text: "Yeah for sure — pull it up", time: "10:25", status: "seen", type: "text" },
  { id: "m3", chatId: "1", sender: "them", author: "Aria", text: "Just pushed it to Figma. The hero card has a soft gradient and the empty state finally feels right.", time: "10:26", type: "text", reactions: ["🔥"] },
  { id: "m4", chatId: "1", sender: "them", author: "Aria", type: "image", imageUrl: "preview", time: "10:26" },
  { id: "m5", chatId: "1", sender: "me", text: "This is gorgeous. Love the depth on the cards.", time: "10:28", status: "seen", type: "text", replyTo: { author: "Aria", text: "Just pushed it to Figma..." } },
  { id: "m6", chatId: "1", sender: "them", author: "Aria", type: "voice", voiceDuration: "0:24", time: "10:30" },
  { id: "m7", chatId: "1", sender: "them", author: "Aria", type: "file", fileName: "Onboarding_v4.fig", fileSize: "8.2 MB", time: "10:31" },
  { id: "m8", chatId: "1", sender: "me", text: "Downloading now. Will leave comments in the next hour.", time: "10:33", status: "delivered", type: "text" },
];

export const sharedMedia = [
  "media-1", "media-2", "media-3", "media-4", "media-5", "media-6",
];

export const sharedFiles = [
  { name: "Onboarding_v4.fig", size: "8.2 MB", date: "Today" },
  { name: "brand-guidelines.pdf", size: "2.1 MB", date: "Mon" },
  { name: "design-tokens.json", size: "12 KB", date: "Sun" },
];

export const groupMembers = [
  { name: "Aria Nakamura", role: "Admin", avatar: "AN", online: true },
  { name: "Marcus Lee", role: "Member", avatar: "ML", online: true },
  { name: "Priya Shah", role: "Member", avatar: "PS", online: false },
  { name: "Jonas Weber", role: "Member", avatar: "JW", online: true },
];

export const notifications = [
  { id: "n1", type: "mention", title: "Aria mentioned you", body: "@you can you check the new flow today?", time: "5m", unread: true },
  { id: "n2", type: "friend", title: "Friend request", body: "Sasha Volkov wants to connect", time: "1h", unread: true },
  { id: "n3", type: "message", title: "New message in Design Team", body: "Marcus: Ship it on Friday", time: "3h", unread: false },
  { id: "n4", type: "system", title: "Security alert", body: "New login from MacBook Pro · San Francisco", time: "Yesterday", unread: false },
];
