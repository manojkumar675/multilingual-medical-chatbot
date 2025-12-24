import { useState, useRef } from "react";
import axios from "axios";

const API_BASE = import.meta.env.VITE_API_BASE;


export default function ChatBox() {
  // ---------------- STATE ----------------
  const [query, setQuery] = useState("");
  const [response, setResponse] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [lang, setLang] = useState("en");

  const recognitionRef = useRef(null);

  // ---------------- SPEECH INPUT LANG MAP ----------------
  const speechLangMap = {
    en: "en-US",
    hi: "hi-IN",
    kn: "kn-IN",
    ta: "ta-IN",
    te: "te-IN"
  };

  // ---------------- 🎙 VOICE INPUT ----------------
  const startVoiceInput = () => {
    if (!("webkitSpeechRecognition" in window)) {
      alert("Speech recognition works only in Chrome / Edge");
      return;
    }

    const recognition = new window.webkitSpeechRecognition();
    recognition.lang = speechLangMap[lang] || "en-US";
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setQuery(transcript);
    };

    recognition.onerror = (e) => {
      console.error("Speech recognition error:", e);
    };

    recognition.start();
    recognitionRef.current = recognition;
  };

  // ---------------- 💬 CHAT API ----------------
  const askQuestion = async () => {
    if (!query.trim()) return;

    setLoading(true);
    setError("");
    setResponse(null);

    try {
      const res = await axios.post(`${API_BASE}/chat`, {
        query: query,
        lang: lang
      });

      setResponse(res.data);
    } catch (err) {
      console.error(err);
      setError("Failed to get response from backend");
    } finally {
      setLoading(false);
    }
  };

  // ---------------- 🔊 VOICE OUTPUT (gTTS BACKEND) ----------------
  const speakText = async (text) => {
    try {
      const res = await axios.post(`${API_BASE}/speak`, {
        text: text,
        lang: lang
      });

      const audio = new Audio(`${API_BASE}${res.data.audio_url}`);
      audio.play();
    } catch (err) {
      console.error(err);
      alert("Voice output failed");
    }
  };

  // ---------------- UI ----------------
  return (
    <div
      className="card"
      style={{
        maxWidth: "600px",
        margin: "40px auto",
        padding: "20px",
        textAlign: "center",
        border: "1px solid #ddd",
        borderRadius: "10px"
      }}
    >
      <h2>💬 Medical Chat</h2>

      {/* 🌐 Language Selector */}
      <div style={{ marginBottom: "10px" }}>
        <select value={lang} onChange={(e) => setLang(e.target.value)}>
          <option value="en">English</option>
          <option value="hi">Hindi</option>
          <option value="kn">Kannada</option>
          <option value="ta">Tamil</option>
          <option value="te">Telugu</option>
        </select>
      </div>

      {/* Input + Mic + Ask */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "8px",
          marginBottom: "12px",
          flexWrap: "wrap"
        }}
      >
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Ask about a disease..."
          style={{
            padding: "8px",
            width: "280px",
            fontSize: "15px"
          }}
        />

        <button onClick={startVoiceInput}>🎙</button>
        <button onClick={askQuestion}>Ask</button>
      </div>

      {loading && <p>Thinking...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {/* Result */}
      {response && (
        <div
          style={{
            marginTop: "15px",
            padding: "12px",
            border: "1px solid #eee",
            borderRadius: "8px",
            textAlign: "left"
          }}
        >
          <h3>{response.disease}</h3>
          <p>{response.description}</p>

          {/* 🔊 Speak Button */}
          <button
            onClick={() => speakText(response.description)}
            style={{ marginTop: "10px" }}
          >
            🔊 Speak
          </button>
        </div>
      )}
    </div>
  );
}
