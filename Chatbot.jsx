import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMuted, setIsMuted] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("chatIsMuted") || "false");
    } catch {
      return false;
    }
  });
  const [messages, setMessages] = useState(() => [
    { sender: "bot", text: "Hi! I’m SmartBot 🤖 — ask me about budgeting or expenses." },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  // 🔊 Stop any ongoing speech instantly when muted
  useEffect(() => {
    localStorage.setItem("chatIsMuted", JSON.stringify(isMuted));
    if (isMuted && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
  }, [isMuted]);

  // 🧹 Reset chat when window is closed
  useEffect(() => {
    if (!isOpen) {
      setMessages([{ sender: "bot", text: "Hi! I’m SmartBot 🤖 — ask me about budgeting or expenses." }]);
      localStorage.removeItem("chatMessages");
      if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    }
  }, [isOpen]);

  // 🪄 Auto scroll
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping, isOpen]);

  const speak = (text) => {
    if (isMuted || !("speechSynthesis" in window)) return;

    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.rate = 1;
    utter.pitch = 1;
    window.speechSynthesis.speak(utter);
  };

  const handleSend = async () => {
    if (!input.trim()) return;
    const userText = input.trim();
    setInput("");
    setMessages((prev) => [...prev, { sender: "user", text: userText }]);
    setIsTyping(true);

    try {
      const res = await fetch("http://localhost:5000/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userText }),
      });

      const data = await res.json();
      const reply = data.reply || "Sorry, I’m having trouble connecting right now 😔";

      setMessages((prev) => [...prev, { sender: "bot", text: reply }]);
      setIsTyping(false);
      speak(reply);
    } catch (err) {
      console.error("Chatbot error:", err);
      setIsTyping(false);
      setMessages((prev) => [
        ...prev,
        { sender: "bot", text: "Sorry, I’m having trouble connecting right now 😔" },
      ]);
    }
  };

  const toggleMute = () => {
    setIsMuted((prev) => {
      const newVal = !prev;
      if (newVal && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
      return newVal;
    });
  };

  return (
    <>
      {/* Floating Button */}
      <motion.div
        initial={{ y: 0 }}
        animate={{ y: [-4, 6, -4] }}
        transition={{ duration: 3, repeat: Infinity }}
        className="fixed bottom-6 right-6 z-[10000] flex items-end gap-3"
      >
        <div className="hidden md:flex items-center">
          <div className="bg-white/95 text-black text-sm px-3 py-2 rounded-2xl shadow-md mr-2">
            Hi — I’m <span className="font-semibold">SmartBot</span> 🤖
          </div>
        </div>

        <button
          onClick={() => setIsOpen((s) => !s)}
          className="w-20 h-20 rounded-full bg-gradient-to-br from-amber-400 to-yellow-400 shadow-lg hover:scale-105 transition flex items-center justify-center"
        >
          {/* 🤖 Robot SVG (larger size) */}
          <svg
            width="70"
            height="70"
            viewBox="0 0 64 64"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <motion.rect
              x="8"
              y="14"
              width="48"
              height="36"
              rx="8"
              fill="#0b1220"
              stroke="#111827"
              strokeWidth="1.5"
              initial={{ rotate: -2 }}
              animate={{ rotate: [-2, 2, -2] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.circle cx="22" cy="30" r="4.5" fill="#fff" />
            <motion.circle cx="42" cy="30" r="4.5" fill="#fff" />
            <rect x="26" y="36" width="12" height="4" rx="2" fill="#111827" />
            <motion.rect
              x="28"
              y="10"
              width="8"
              height="6"
              rx="2"
              fill="#fcd34d"
              initial={{ y: 0 }}
              animate={{ y: [-2, 2, -2] }}
              transition={{ duration: 2.5, repeat: Infinity }}
            />
            <motion.g
              initial={{ opacity: 0.6 }}
              animate={{ opacity: [0.6, 1, 0.6] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              <circle cx="22" cy="30" r="1.4" fill="#111827" />
              <circle cx="42" cy="30" r="1.4" fill="#111827" />
            </motion.g>
          </svg>
        </button>
      </motion.div>

      {/* Chat window */}
      <AnimatePresence>
        {isOpen && (
         <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.25 }}
            className="fixed bottom-24 right-6 w-[480px] h-[540px] bg-gray-900 border border-amber-300/20 rounded-2xl shadow-2xl flex flex-col          overflow-hidden z-[99999]"
              >

            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3 bg-amber-400/95 text-black font-semibold">
              <span>💬 SmartBot — Financial Assistant</span>
              <div className="flex gap-2">
                <button
                  onClick={toggleMute}
                  className="text-sm bg-black/20 px-2 py-1 rounded-md hover:bg-black/30 transition"
                  title={isMuted ? "Unmute" : "Mute"}
                >
                  {isMuted ? "🔇" : "🔊"}
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  className="text-sm bg-black/20 px-2 py-1 rounded-md hover:bg-black/30 transition"
                >
                  ✕
                </button>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-black/80">
              {messages.map((m, i) => (
                <div
                  key={i}
                  className={`max-w-[85%] rounded-lg px-4 py-2 text-sm break-words ${
                    m.sender === "user"
                      ? "bg-amber-400 text-black ml-auto"
                      : "bg-gray-800 text-amber-200"
                  }`}
                >
                  {m.text}
                </div>
              ))}

              {isTyping && (
                <div className="flex gap-1 items-center bg-gray-800 text-amber-200 px-3 py-2 rounded-lg w-max">
                  {[0, 0.15, 0.3].map((delay, i) => (
                    <motion.span
                      key={i}
                      animate={{ y: [0, -6, 0] }}
                      transition={{ duration: 0.6, repeat: Infinity, delay }}
                      className="w-2 h-2 bg-amber-300 rounded-full"
                    />
                  ))}
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="p-3 bg-gray-800 flex gap-2">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSend()}
                placeholder="Ask about budgets, savings..."
                className="flex-1 bg-gray-700 px-3 py-2 rounded-md text-sm text-white outline-none"
              />
              <button
                onClick={handleSend}
                className="bg-amber-400 px-4 py-2 rounded-md font-semibold text-black hover:bg-amber-300 transition"
              >
                Send
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
