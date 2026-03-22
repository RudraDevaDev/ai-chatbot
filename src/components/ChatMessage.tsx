import { motion } from "framer-motion";
import ReactMarkdown from "react-markdown";
import { Bot, User } from "lucide-react";

interface ChatMessageProps {
  role: "user" | "assistant";
  content: string;
  index: number;
}

const ChatMessage = ({ role, content, index }: ChatMessageProps) => {
  const isUser = role === "user";

  return (
    <motion.div
      initial={{ opacity: 0, y: 16, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94], delay: index * 0.05 }}
      className={`flex gap-3 px-4 py-5 rounded-2xl ${isUser ? "bg-chat-user" : "bg-chat-ai"}`}
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 400, damping: 20, delay: index * 0.05 + 0.1 }}
        className={`flex-shrink-0 w-8 h-8 rounded-xl flex items-center justify-center ${
          isUser ? "bg-secondary" : "bg-primary/15"
        }`}
      >
        {isUser ? (
          <User className="w-4 h-4 text-foreground" />
        ) : (
          <Bot className="w-4 h-4 text-primary" />
        )}
      </motion.div>
      <div className="flex-1 min-w-0 prose prose-invert prose-sm max-w-none prose-p:leading-relaxed prose-pre:bg-secondary prose-pre:rounded-xl prose-code:text-primary prose-headings:text-foreground">
        <ReactMarkdown>{content}</ReactMarkdown>
      </div>
    </motion.div>
  );
};

export default ChatMessage;
