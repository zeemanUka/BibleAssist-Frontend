/* eslint-disable no-unused-vars */
import { motion } from "framer-motion";

export function Header() {
  return (
    <motion.header
      className="w-full py-4 px-6 flex items-center justify-between border-b border-slate-800 bg-slate-950/70 backdrop-blur-md sticky top-0 z-20"
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="flex items-center gap-2">
        <div className="h-9 w-9 rounded-2xl bg-indigo-500 flex items-center justify-center text-sm font-semibold shadow-lg shadow-indigo-500/40">
          BA
        </div>
        <div>
          <div className="text-sm text-slate-300">Bible Assist</div>
          <div className="text-xs text-slate-500">Live scripture companion</div>
        </div>
      </div>
      <div className="text-xs text-slate-500">
        Built with FastAPI · React · Whisper
      </div>
    </motion.header>
  );
}
