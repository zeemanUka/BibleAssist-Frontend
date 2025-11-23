import { useEffect, useRef, useState } from "react";

const wsBaseURL = import.meta.env.VITE_WS_BASE_URL || "ws://127.0.0.1:8000";

export function useVerseWebSocket() {
  const [messages, setMessages] = useState([]);
  const wsRef = useRef(null);

  useEffect(() => {
    const ws = new WebSocket(`${wsBaseURL}/ws/verses`);
    wsRef.current = ws;

    ws.onopen = () => {
      // you can send a ping or nothing; we just keep it open
    };

    ws.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        if (data.type === "verse") {
          setMessages((prev) => [data, ...prev].slice(0, 20));
        }
      } catch (e) {
        console.error("Invalid WS message", e);
      }
    };

    ws.onerror = (err) => {
      console.error("WebSocket error", err);
    };

    ws.onclose = () => {};

    return () => {
      ws.close();
    };
  }, []);

  return messages;
}
