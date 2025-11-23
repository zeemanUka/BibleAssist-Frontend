/* eslint-disable no-unused-vars */
import { useVerseWebSocket } from "../hooks/useVerseWebSocket";
import { VerseCard } from "./VerseCard";
import { motion } from "framer-motion";

export function LiveVerseFeed() {
  const messages = useVerseWebSocket();

  return (
    <motion.div
      className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4 shadow-lg shadow-black/40 h-full flex flex-col"
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
    >
      <div className="flex items-center justify-between mb-2">
        <div className="text-sm text-slate-200">Live verse feed</div>
        <div className="text-[0.65rem] text-slate-500">
          Shows verses pushed from backend (lookup + STT)
        </div>
      </div>
      <div className="flex-1 overflow-auto space-y-3 pr-1">
        {messages.length === 0 && (
          <p className="text-xs text-slate-600">
            Nothing yet. Trigger a lookup or upload audio to see verses here.
          </p>
        )}
        {messages.map((m, idx) => (
          <VerseCard
            key={`${m.reference}-${idx}`}
            reference={m.reference}
            verses={m.verses}
            highlight={idx === 0}
          />
        ))}
      </div>
    </motion.div>
  );
}
