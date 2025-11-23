import axios from "axios";

const apiBaseURL = import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000";

export const api = axios.create({
  baseURL: apiBaseURL,
});

// health
export function getHealth() {
  return api.get("/health");
}

// /verse
export function getVerse(book, chapter, verse) {
  return api.get("/verse", {
    params: { book, chapter, verse },
  });
}

// /verses
export function getVerses(book, chapter, start_verse, end_verse) {
  return api.get("/verses", {
    params: { book, chapter, start_verse, end_verse },
  });
}

// /lookup
export function lookupReference(query, sermonSessionId) {
  return api.post(
    "/lookup",
    { query },
    {
      headers: sermonSessionId
        ? { "SermonSession-Id": sermonSessionId }
        : undefined,
    }
  );
}

// /realtime/ws-info (debug/info)
export function getWsInfo() {
  return api.get("/realtime/ws-info");
}

// /stt/transcribe-and-lookup
export function sttTranscribeAndLookup(file, sermonSessionId) {
  const formData = new FormData();
  formData.append("file", file);

  return api.post("/stt/transcribe-and-lookup", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
      ...(sermonSessionId ? { "SermonSession-Id": sermonSessionId } : {}),
    },
  });
}
