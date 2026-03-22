import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

const suggestions = [
  "Explain quantum computing simply",
  "Write a Python fizzbuzz",
  "What's the meaning of life?",
  "Help me debug my code",
];

const EmptyState = ({ onSelect }: { onSelect: (s: string) => void }) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ duration: 0.6 }}
    className="flex flex-col items-center justify-center flex-1 gap-8 px-4"
  >
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: "spring", stiffness: 200, damping: 20, delay: 0.1 }}
      className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center"
    >
      <Sparkles className="w-8 h-8 text-primary" />
    </motion.div>
    <div className="text-center space-y-2">
      <h1 className="text-2xl font-semibold text-foreground">What can I help with?</h1>
      <p className="text-muted-foreground text-sm">Powered by Ollama · Running locally</p>
    </div>
    <div className="grid grid-cols-2 gap-2 max-w-md w-full">
      {suggestions.map((s, i) => (
        <motion.button
          key={s}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 + i * 0.08 }}
          whileHover={{ scale: 1.02, backgroundColor: "hsl(var(--secondary))" }}
          whileTap={{ scale: 0.98 }}
          onClick={() => onSelect(s)}
          className="text-left text-sm text-secondary-foreground bg-card border border-border rounded-xl px-4 py-3 transition-colors duration-200 hover:border-primary/30"
        >
          {s}
        </motion.button>
      ))}
    </div>
  </motion.div>
);

export default EmptyState;
