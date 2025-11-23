/* eslint-disable no-unused-vars */
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

const wsBaseURL = import.meta.env.VITE_WS_BASE_URL || "ws://127.0.0.1:8000";

export function LiveMicRecorder() {
  const [isRecording, setIsRecording] = useState(false);
  const [error, setError] = useState("");
  const mediaRecorderRef = useRef(null);
  const streamRef = useRef(null);
  const wsRef = useRef(null);

  async function startRecording() {
    setError("");

    try {
      // 1) Ask for microphone access
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;

      // 2) Open WebSocket to backend audio-stream
      const ws = new WebSocket(`${wsBaseURL}/ws/audio-stream`);
      wsRef.current = ws;

      // Wait until WebSocket is open before starting to send data
      ws.onopen = () => {
        // 3) Set up MediaRecorder on the mic stream
        const mediaRecorder = new MediaRecorder(stream, {
          mimeType: "audio/webm",
        });
        mediaRecorderRef.current = mediaRecorder;

        mediaRecorder.ondataavailable = async (event) => {
          if (!event.data || event.data.size === 0) return;
          if (!wsRef.current || wsRef.current.readyState !== WebSocket.OPEN) return;

          // Convert blob to ArrayBuffer, then send as binary
          const buffer = await event.data.arrayBuffer();
          wsRef.current.send(buffer);
        };

        // Collect small chunks every 1 second (1000ms)
        mediaRecorder.start(1000);
        setIsRecording(true);
      };

      ws.onerror = (e) => {
        console.error("Audio WS error", e);
        setError("WebSocket error – check backend is running.");
      };

      ws.onclose = () => {
        // If it closes unexpectedly while recording, stop local recorder
        if (mediaRecorderRef.current && mediaRecorderRef.current.state !== "inactive") {
          mediaRecorderRef.current.stop();
        }
        if (streamRef.current) {
          streamRef.current.getTracks().forEach((t) => t.stop());
        }
        setIsRecording(false);
      };
    } catch (err) {
      console.error(err);
      setError("Could not access microphone. Check browser permissions.");
    }
  }

  function stopRecording() {
    setError("");

    try {
      if (mediaRecorderRef.current && mediaRecorderRef.current.state !== "inactive") {
        mediaRecorderRef.current.stop();
      }
    } catch (e) {
      console.error(e);
    }

    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }

    if (wsRef.current && wsRef.current.readyState === WebSocket.OPEN) {
      wsRef.current.close();
    }

    setIsRecording(false);
  }

  // Clean up if component unmounts
  useEffect(() => {
    return () => {
      if (mediaRecorderRef.current && mediaRecorderRef.current.state !== "inactive") {
        mediaRecorderRef.current.stop();
      }
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((t) => t.stop());
      }
      if (wsRef.current && wsRef.current.readyState === WebSocket.OPEN) {
        wsRef.current.close();
      }
    };
  }, []);

  return (
    <motion.div
      className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4 shadow-lg shadow-black/40 space-y-3"
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="text-sm text-slate-200">Live microphone</div>
        <div className="text-[0.65rem] text-slate-500">
          Stream live audio; verses appear automatically when detected.
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={isRecording ? stopRecording : startRecording}
          className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-medium shadow-md transition-transform duration-150 hover:-translate-y-0.5 active:translate-y-0 ${
            isRecording
              ? "bg-rose-500 text-white shadow-rose-500/40 hover:bg-rose-400"
              : "bg-indigo-500 text-white shadow-indigo-500/40 hover:bg-indigo-400"
          }`}
        >
          <span
            className={`h-2 w-2 rounded-full ${
              isRecording ? "bg-lime-300 animate-pulse" : "bg-slate-200"
            }`}
          />
          {isRecording ? "Stop recording" : "Start recording"}
        </button>
        <div className="text-[0.65rem] text-slate-500">
          {isRecording
            ? "Listening… say something like “John chapter 3 verse 16”."
            : "Click to start. Browser will ask for microphone permission."}
        </div>
      </div>

      {error && (
        <div className="text-[0.7rem] text-rose-400 bg-rose-950/40 border border-rose-900/60 rounded-xl px-3 py-2">
          {error}
        </div>
      )}
    </motion.div>
  );
}
