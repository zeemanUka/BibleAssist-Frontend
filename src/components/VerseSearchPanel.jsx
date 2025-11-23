/* eslint-disable no-unused-vars */
import { useState } from "react";
import { getVerse, getVerses } from "../api/client";
import { VerseCard } from "./VerseCard";
import { motion } from "framer-motion";

export function VerseSearchPanel() {
  const [book, setBook] = useState("John");
  const [chapter, setChapter] = useState(3);
  const [start, setStart] = useState(16);
  const [end, setEnd] = useState(16);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  async function handleSingle() {
    setLoading(true);
    try {
      const res = await getVerse(book, chapter, start);
      setResult({
        reference: `${res.data.book} ${res.data.chapter}:${res.data.verse}`,
        verses: [res.data],
      });
    } catch (e) {
      console.error(e);
      alert("Verse not found");
    } finally {
      setLoading(false);
    }
  }

  async function handleRange() {
    setLoading(true);
    try {
      const res = await getVerses(book, chapter, start, end);
      setResult(res.data);
    } catch (e) {
      console.error(e);
      alert("Verses not found");
    } finally {
      setLoading(false);
    }
  }

  return (
    <motion.div
      className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4 shadow-lg shadow-black/40 space-y-3"
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
    >
      <div className="text-sm text-slate-200">Direct verse search (debug)</div>
      <div className="grid grid-cols-4 gap-2 text-xs">
        <input
          className="rounded-xl bg-slate-950/70 border border-slate-800 px-2 py-1 text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/70"
          value={book}
          onChange={(e) => setBook(e.target.value)}
          placeholder="Book"
        />
        <input
          type="number"
          className="rounded-xl bg-slate-950/70 border border-slate-800 px-2 py-1 text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/70"
          value={chapter}
          onChange={(e) => setChapter(parseInt(e.target.value || 1, 10))}
          placeholder="Chapter"
        />
        <input
          type="number"
          className="rounded-xl bg-slate-950/70 border border-slate-800 px-2 py-1 text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/70"
          value={start}
          onChange={(e) => setStart(parseInt(e.target.value || 1, 10))}
          placeholder="Start"
        />
        <input
          type="number"
          className="rounded-xl bg-slate-950/70 border border-slate-800 px-2 py-1 text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/70"
          value={end}
          onChange={(e) => setEnd(parseInt(e.target.value || 1, 10))}
          placeholder="End"
        />
      </div>
      <div className="flex gap-2 text-xs">
        <button
          onClick={handleSingle}
          disabled={loading}
          className="rounded-xl bg-slate-800 px-3 py-1.5 text-slate-100 hover:bg-slate-700 transition"
        >
          Single
        </button>
        <button
          onClick={handleRange}
          disabled={loading}
          className="rounded-xl bg-slate-800 px-3 py-1.5 text-slate-100 hover:bg-slate-700 transition"
        >
          Range
        </button>
      </div>
      {result && <VerseCard reference={result.reference} verses={result.verses} />}
    </motion.div>
  );
}
