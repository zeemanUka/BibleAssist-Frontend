/* eslint-disable no-unused-vars */
import { useEffect, useState } from "react";
import { getWsInfo } from "../api/client";
import { motion } from "framer-motion";

export function WsInfoPanel() {
  const [info, setInfo] = useState(null);

  useEffect(() => {
    getWsInfo()
      .then((res) => setInfo(res.data))
      .catch((err) => console.error(err));
  }, []);

  if (!info) {
    return null;
  }

  return (
    <motion.div
      className="rounded-2xl border border-slate-800 bg-slate-900/70 p-3 text-[0.7rem] text-slate-500 mt-3"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <div className="mb-1 text-xs text-slate-300">WebSocket info</div>
      <div>URL example: {info.url}</div>
      <div className="mt-1">
        Example payload type: <span className="text-slate-300">{info.message_type}</span>
      </div>
    </motion.div>
  );
}
