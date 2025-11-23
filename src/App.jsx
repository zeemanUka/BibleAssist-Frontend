/* eslint-disable no-unused-vars */
import { useState } from "react";
import { Header } from "./components/Header";
import { HealthStatus } from "./components/HealthStatus";
import { LookupForm } from "./components/LookupForm";
import { AudioUpload } from "./components/AudioUpload";
import { LiveVerseFeed } from "./components/LiveVerseFeed";
import { VerseCard } from "./components/VerseCard";
import { WsInfoPanel } from "./components/WsInfoPanel";
import { VerseSearchPanel } from "./components/VerseSearchPanel";
import { LiveMicRecorder } from "./components/LiveMicRecorder";
import { motion } from "framer-motion";

function App() {
  const [lastLookup, setLastLookup] = useState(null);

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-slate-950 via-slate-950 to-slate-900 text-slate-50">
      <Header />
      <main className="flex-1 flex flex-col items-center px-4 py-4">
        <div className="w-full max-w-6xl space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <motion.h1
                className="text-lg text-slate-100"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                Live Bible verse companion
              </motion.h1>
              <motion.p
                className="text-xs text-slate-500"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.05 }}
              >
                Type or speak references; see verses instantly across connected devices.
              </motion.p>
            </div>
            <HealthStatus />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <div className="lg:col-span-2 space-y-4">
              <LookupForm onResult={setLastLookup} />
              <AudioUpload onResult={setLastLookup} />
              <LiveMicRecorder />  
              <VerseSearchPanel />
              <WsInfoPanel />
            </div>
            <div className="space-y-4">
              <LiveVerseFeed />
              {lastLookup && (
                <VerseCard
                  reference={lastLookup.reference}
                  verses={lastLookup.verses}
                  highlight
                />
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
