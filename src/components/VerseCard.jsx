/* eslint-disable no-unused-vars */
import { motion } from "framer-motion";

export function VerseCard({ reference, verses, highlight }) {
  return (
    <motion.div
      className={`rounded-2xl border border-slate-800 bg-slate-900/70 p-4 shadow-lg shadow-black/40 ${
        highlight ? "ring-2 ring-indigo-500/70" : ""
      }`}
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 260, damping: 20 }}
    >
      <div className="text-xs uppercase tracking-wide text-slate-500 mb-1">
        {reference}
      </div>
      <div className="space-y-1">
        {verses.map((v) => (
          <p key={`${v.book}-${v.chapter}-${v.verse}`} className="text-sm text-slate-100">
            <span className="text-xs text-slate-500 mr-2">
              {v.book} {v.chapter}:{v.verse}
            </span>
            {v.text}
          </p>
        ))}
      </div>
    </motion.div>
  );
}
