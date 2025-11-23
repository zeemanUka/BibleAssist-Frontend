/* eslint-disable no-unused-vars */
import { useEffect, useState } from "react";
import { getHealth } from "../api/client";
import { motion } from "framer-motion";

export function HealthStatus() {
  const [status, setStatus] = useState("checking");

  useEffect(() => {
    getHealth()
      .then(() => setStatus("ok"))
      .catch(() => setStatus("down"));
  }, []);

  const color =
    status === "ok"
      ? "bg-emerald-500"
      : status === "down"
      ? "bg-rose-500"
      : "bg-amber-400";

  const label =
    status === "ok" ? "Backend online" : status === "down" ? "Backend down" : "Checking...";

  return (
    <motion.div
      className="inline-flex items-center gap-2 rounded-full bg-slate-900/70 px-3 py-1 text-xs text-slate-300 border border-slate-800"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <span className={`h-2 w-2 rounded-full ${color} animate-pulse`} />
      <span>{label}</span>
    </motion.div>
  );
}
