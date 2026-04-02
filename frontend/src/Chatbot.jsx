import React, { useState, useRef, useEffect } from "react";
import axios from "axios";
import "./Chatbot.css";

const API_URL = "http://127.0.0.1:5000/get_response";

const Chatbot = () => {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [language, setLanguage] = useState("hindi");
  const [loading, setLoading] = useState(false);
  const [showPulse, setShowPulse] = useState(true);

  const chatBoxRef = useRef(null);
  const textareaRef = useRef(null);

  useEffect(() => {
    if (chatBoxRef.current) {
      chatBoxRef.current.scrollTop = chatBoxRef.current.scrollHeight;
    }
  }, [messages]);

  useEffect(() => {
    const textarea = textareaRef.current;
    if (textarea) {
      textarea.style.height = "auto";
      textarea.style.height = Math.min(textarea.scrollHeight, 120) + "px";
    }
  }, [input]);

  // Stop pulse after first open
  const handleOpen = () => {
    setOpen(true);
    setShowPulse(false);
  };

  const sendMessage = async () => {
    if (!input.trim()) return;
    const userText = input.trim();
    setMessages(prev => [...prev, { sender: "user", text: userText }]);
    setInput("");
    setLoading(true);
    try {
      const res = await axios.post(API_URL, {
        user_input: userText,
        language: language,
      });
      setMessages(prev => [...prev, { sender: "bot", text: res.data.response }]);
    } catch {
      setMessages(prev => [...prev, { sender: "bot", text: "⚠️ कनेक्शन में त्रुटि। कृपया पुनः प्रयास करें।" }]);
    }
    setLoading(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <>
      {/* Floating Trigger Button */}
      <button
        id="chatbot-trigger"
        className={`cb-trigger ${open ? "cb-trigger--open" : ""} ${showPulse ? "cb-trigger--pulse" : ""}`}
        onClick={open ? () => setOpen(false) : handleOpen}
        aria-label="Open sugarcane chatbot"
        title="गन्ना AI चैटबॉट"
      >
        {open ? (
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        ) : (
          <span className="cb-trigger-icon">🌾</span>
        )}
      </button>

      {/* Chat Panel */}
      <div className={`cb-panel ${open ? "cb-panel--visible" : ""}`}>
        {/* Header */}
        <div className="cb-header">
          <div className="cb-header-left">
            <div className="cb-avatar">🌱</div>
            <div>
              <div className="cb-header-title">गन्ना AI सहायक</div>
              <div className="cb-header-sub">● ऑनलाइन</div>
            </div>
          </div>
          <select
            className="cb-lang"
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
          >
            <option value="hindi">हिंदी</option>
            <option value="maithili">मैथिली</option>
          </select>
        </div>

        {/* Messages */}
        <div className="cb-messages" ref={chatBoxRef}>
          {messages.length === 0 && (
            <div className="cb-welcome">
              <div className="cb-welcome-icon">🌿</div>
              <p>नमस्ते! गन्ने की खेती से जुड़ा कोई भी सवाल पूछें।</p>
              <div className="cb-suggestions">
                {["बुवाई का सही समय?", "सिंचाई कब करें?", "कीट नियंत्रण"].map(s => (
                  <button key={s} className="cb-suggestion" onClick={() => {
                    setInput(s);
                    textareaRef.current?.focus();
                  }}>{s}</button>
                ))}
              </div>
            </div>
          )}

          {messages.map((m, i) => (
            <div key={i} className={`cb-msg ${m.sender === "user" ? "cb-msg--user" : "cb-msg--bot"}`}>
              {m.sender === "bot" && <span className="cb-msg-avatar">🌾</span>}
              <div className="cb-msg-bubble">{m.text}</div>
            </div>
          ))}

          {loading && (
            <div className="cb-msg cb-msg--bot">
              <span className="cb-msg-avatar">🌾</span>
              <div className="cb-typing">
                <span /><span /><span />
              </div>
            </div>
          )}
        </div>

        {/* Input */}
        <div className="cb-input-row">
          <textarea
            ref={textareaRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="प्रश्न लिखें..."
            rows={1}
          />
          <button
            className={`cb-send ${input.trim() ? "cb-send--active" : ""}`}
            onClick={sendMessage}
            disabled={!input.trim()}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/>
            </svg>
          </button>
        </div>
      </div>
    </>
  );
};

export default Chatbot;
