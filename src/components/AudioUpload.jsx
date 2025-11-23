/* eslint-disable no-unused-vars */
import { useState } from "react";
import { sttTranscribeAndLookup } from "../api/client";
import { motion } from "framer-motion";

export function AudioUpload({ onResult }) {
  const [file, setFile] = useState(null);
  const [sessionId, setSessionId] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!file) {
      alert("Pick an audio file first");
      return;
    }
    setLoading(true);
    try {
      const res = await sttTranscribeAndLookup(file, sessionId || undefined);
      onResult(res.data);
    } catch (err) {
      console.error(err);
      alert("Failed to transcribe and lookup");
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
        <div className="text-sm text-slate-200">Audio reference (Whisper)</div>
        <div className="text-[0.65rem] text-slate-500">
          Upload a short clip where you say “John chapter 3 verse 16”
        </div>
      </div>
      <input
        type="file"
        accept="audio/*"
        onChange={(e) => setFile(e.target.files?.[0] || null)}
        className="w-full text-xs text-slate-300 file:mr-3 file:rounded-lg file:border-0 file:bg-indigo-500 file:px-3 file:py-1.5 file:text-xs file:font-medium file:text-white hover:file:bg-indigo-400"
      />
      <div className="flex gap-2 items-center">
        <input
          value={sessionId}
          onChange={(e) => setSessionId(e.target.value)}
          className="flex-1 rounded-xl bg-slate-950/70 border border-slate-800 px-3 py-2 text-xs text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/70 focus:border-indigo-500/70 placeholder:text-slate-600"
          placeholder="Optional: SermonSession-Id"
        />
        <button
          type="submit"
          disabled={loading}
          className="inline-flex items-center justify-center rounded-xl bg-emerald-500 px-4 py-2 text-xs font-medium text-white shadow-md shadow-emerald-500/40 hover:bg-emerald-400 transition-transform duration-150 hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {loading ? "Processing..." : "Transcribe + Lookup"}
        </button>
      </div>
    </motion.form>
  );
}
