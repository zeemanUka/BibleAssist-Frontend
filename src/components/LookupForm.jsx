/* eslint-disable no-unused-vars */
import { useState } from "react";
import { lookupReference } from "../api/client";
import { motion } from "framer-motion";

export function LookupForm({ onResult }) {
  const [query, setQuery] = useState("John 3:16");
  const [sessionId, setSessionId] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await lookupReference(query, sessionId || undefined);
      onResult(res.data);
    } catch (err) {
      console.error(err);
      alert("Failed to lookup reference");
    } finally {
      setLoading(false);
    }
  }

  return (
    <motion.form
      onSubmit={handleSubmit}
      className="space-y-3 rounded-2xl border border-slate-800 bg-slate-900/70 p-4 shadow-lg shadow-black/40"
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="text-sm text-slate-200">Text reference</div>
        <div className="text-[0.65rem] text-slate-500">
          Examples: “John 3:16”, “John 3:16-18”, “John chapter 3 verse 16”
        </div>
      </div>
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="w-full rounded-xl bg-slate-950/70 border border-slate-800 px-3 py-2 text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/70 focus:border-indigo-500/70 placeholder:text-slate-600"
        placeholder="Type a reference the pastor mentions..."
      />
      <div className="flex gap-2 items-center">
        <input
          value={sessionId}
          onChange={(e) => setSessionId(e.target.value)}
          className="flex-1 rounded-xl bg-slate-950/70 border border-slate-800 px-3 py-2 text-xs text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/70 focus:border-indigo-500/70 placeholder:text-slate-600"
          placeholder="Optional: SermonSession-Id (e.g. sunday-first-service)"
        />
        <button
          type="submit"
          disabled={loading}
          className="inline-flex items-center justify-center rounded-xl bg-indigo-500 px-4 py-2 text-xs font-medium text-white shadow-md shadow-indigo-500/40 hover:bg-indigo-400 transition-transform duration-150 hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {loading ? "Looking..." : "Lookup"}
        </button>
      </div>
    </motion.form>
  );
}
