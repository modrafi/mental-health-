import { useState, useEffect, useRef } from "react";

const BOT_NAME = "Serenity";
const BOT_AVATAR = "S";

const RESPONSES = {
  stress: {
    keywords: ["stress", "stressed", "anxiety", "anxious", "panic", "overwhelmed", "nervous", "worry", "worried"],
    replies: [
      "I hear you — stress can feel really heavy. Here are some calming techniques:\n\n🌬️ **Box Breathing:** Inhale 4s → Hold 4s → Exhale 4s → Hold 4s. Repeat 4 times.\n\n🧘 **5-4-3-2-1 Grounding:** Name 5 things you see, 4 you feel, 3 you hear, 2 you smell, 1 you taste.\n\n💧 **Drink water** and step outside for even 5 minutes — fresh air resets your nervous system.\n\nYou're doing better than you think. 💙",
      "Anxiety is tough, but it's manageable. Try progressive muscle relaxation: tense each muscle group for 5 seconds, then release. Start from your toes up to your shoulders. Also, journaling for 10 minutes about what's worrying you can help your brain 'offload' the anxiety. You've got this! 🌿",
    ],
  },
  sad: {
    keywords: ["sad", "depressed", "depression", "crying", "cry", "hopeless", "worthless", "lonely", "alone", "unhappy", "miserable", "grief"],
    replies: [
      "I'm really sorry you're feeling this way. Your feelings are completely valid, and it takes courage to acknowledge them. 💜\n\nSome gentle reminders:\n• It's okay to not be okay\n• Bad days don't define you\n• Small steps count — even getting out of bed matters\n\nTry calling or texting a friend or family member today. Human connection, even brief, can lift the weight. Would you like to talk more about what's going on?",
      "Feeling low is hard, and I want you to know you're not alone in this. 🌸 Sometimes our minds lie to us about our worth — please don't believe those thoughts.\n\nA small act of self-care today: brew a warm drink, put on a comfort show, or take a slow walk. Be as gentle with yourself as you'd be with a dear friend. If these feelings persist, please consider speaking with a counselor.",
    ],
  },
  exam: {
    keywords: ["exam", "exams", "study", "studying", "test", "assignment", "deadline", "marks", "grade", "syllabus", "revision", "notes"],
    replies: [
      "Study smarter, not harder! Here's a proven approach 📚\n\n⏱️ **Pomodoro Technique:** 25 min focused study → 5 min break. After 4 rounds, take a 20-min break.\n\n🧠 **Active Recall:** Close your notes and try to write down everything you remember — this beats re-reading by 50%.\n\n📋 **Prioritize:** List topics by exam weight × difficulty. Tackle hard-high-weight topics when your mind is freshest.\n\nAlso, 7–8 hours of sleep improves memory retention more than an all-nighter ever will. You've got this! 🎯",
      "Feeling behind on studies? Start with just **one page or one concept** right now. Momentum builds from small starts.\n\n🗓️ Make a study schedule with realistic time blocks. Include meals, breaks, and sleep — they're non-negotiable.\n\n👥 Study groups can help for tricky topics. Teaching a concept to someone else is the fastest way to master it (Feynman Technique).\n\nBelieve in your preparation. Anxiety before exams is normal — channel it into focus! 💪",
    ],
  },
  help: {
    keywords: ["help", "helpline", "hotline", "crisis", "emergency", "support", "counselor", "therapist", "doctor"],
    replies: [
      "You're brave for reaching out — that matters. Here are resources you can contact:\n\n📞 **iCall (India):** 9152987821 — Free psychological support\n📞 **Vandrevala Foundation:** 1860-2662-345 (24/7)\n📞 **NIMHANS:** 080-46110007\n\n💬 **Talk to someone you trust** — a parent, teacher, friend, or college counselor. You don't have to carry this alone.\n\n🏥 Your college may also have a **Student Wellness Center** — please check and make use of it.\n\nYou deserve support. Please reach out. 💙",
    ],
  },
  greeting: {
    keywords: ["hi", "hello", "hey", "good morning", "good evening", "good afternoon", "sup", "what's up"],
    replies: [
      "Hello! I'm Serenity, your mental wellness companion 🌿 I'm here to listen and support you. How are you feeling today?\n\nYou can talk to me about stress, sadness, study pressure, or anything on your mind. I'm here for you.",
      "Hey there! 😊 So glad you stopped by. Whether you're having a great day or a rough one, I'm here to chat. What's on your mind?",
    ],
  },
  positive: {
    keywords: ["happy", "great", "amazing", "wonderful", "good", "fine", "fantastic", "excited", "joyful", "grateful"],
    replies: [
      "That's wonderful to hear! 🌟 Positive energy is contagious. What's making you feel great today? Celebrating the good moments — big or small — is so important for mental wellbeing.",
      "So happy to hear that! 😊 Cherish that feeling. If you ever want to talk about anything, good or challenging, I'm always here for you. Keep that wonderful energy going! ✨",
    ],
  },
  default: [
    "Thank you for sharing that with me. I'm here to listen. Could you tell me a bit more about how you're feeling? You can also try keywords like 'stress', 'sad', 'exam help', or 'help' and I'll offer more specific support. 💙",
    "I hear you. Sometimes just expressing what's on your mind helps. Feel free to share more — whether it's about stress, studies, or anything else. I'm here for you. 🌿",
    "That sounds meaningful. I want to understand better. Can you tell me more about what's going on? Remember, whatever you're going through, you don't have to face it alone. 💜",
  ],
};

function getBotResponse(input) {
  const lower = input.toLowerCase();
  for (const [, data] of Object.entries(RESPONSES)) {
    if (data.keywords && data.keywords.some((kw) => lower.includes(kw))) {
      const arr = data.replies;
      return arr[Math.floor(Math.random() * arr.length)];
    }
  }
  const def = RESPONSES.default;
  return def[Math.floor(Math.random() * def.length)];
}

function formatMessage(text) {
  return text
    .split("\n")
    .map((line, i) => {
      const bold = line.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>");
      return `<span key=${i}>${bold}</span>`;
    })
    .join("<br/>");
}

function MessageBubble({ msg, dark }) {
  const isBot = msg.role === "bot";
  return (
    <div
      className={`flex items-end gap-2 mb-3 ${isBot ? "justify-start" : "justify-end"}`}
      style={{ animation: "fadeSlide 0.3s ease both" }}
    >
      {isBot && (
        <div
          className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold text-white"
          style={{ background: "linear-gradient(135deg, #4ade80 0%, #22c55e 100%)" }}
        >
          {BOT_AVATAR}
        </div>
      )}
      <div
        className={`max-w-xs sm:max-w-sm md:max-w-md px-4 py-3 rounded-2xl text-sm leading-relaxed shadow-sm ${
          isBot
            ? dark
              ? "bg-gray-700 text-gray-100 rounded-tl-sm"
              : "bg-white text-gray-800 rounded-tl-sm border border-gray-100"
            : "text-white rounded-br-sm"
        }`}
        style={
          !isBot
            ? { background: "linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)" }
            : {}
        }
        dangerouslySetInnerHTML={{ __html: formatMessage(msg.text) }}
      />
      {!isBot && (
        <div
          className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold text-white"
          style={{ background: "linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)" }}
        >
          U
        </div>
      )}
    </div>
  );
}

function TypingIndicator({ dark }) {
  return (
    <div className="flex items-end gap-2 mb-3">
      <div
        className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold text-white"
        style={{ background: "linear-gradient(135deg, #4ade80 0%, #22c55e 100%)" }}
      >
        {BOT_AVATAR}
      </div>
      <div
        className={`px-4 py-3 rounded-2xl rounded-tl-sm shadow-sm ${dark ? "bg-gray-700" : "bg-white border border-gray-100"}`}
      >
        <div className="flex gap-1 items-center h-4">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="w-2 h-2 rounded-full bg-green-400"
              style={{ animation: `bounce 1.2s ease-in-out ${i * 0.2}s infinite` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

const MOODS = [
  { label: "Happy", emoji: "😊", color: "#22c55e", msg: "I'm feeling happy today!" },
  { label: "Neutral", emoji: "😐", color: "#f59e0b", msg: "I'm feeling okay, just neutral." },
  { label: "Sad", emoji: "😢", color: "#3b82f6", msg: "I'm feeling sad right now." },
  { label: "Anxious", emoji: "😰", color: "#a855f7", msg: "I'm feeling anxious and stressed." },
];

const SUGGESTIONS = ["I'm stressed 😟", "Help me study 📚", "I feel lonely 💙", "I need help 🆘"];

export default function MentalHealthChatbot() {
  const [dark, setDark] = useState(false);
  const [messages, setMessages] = useState(() => {
    try {
      const saved = localStorage.getItem("mh_chat_history");
      return saved
        ? JSON.parse(saved)
        : [{ id: 1, role: "bot", text: "Hi there! I'm Serenity 🌿, your mental wellness companion.\n\nI'm here to listen and support you through stress, sadness, exam pressure, or anything on your mind.\n\nHow are you feeling today? You can also tap a mood below to get started. 💙" }];
    } catch {
      return [{ id: 1, role: "bot", text: "Hi there! I'm Serenity 🌿, your mental wellness companion.\n\nI'm here to listen and support you through stress, sadness, exam pressure, or anything on your mind.\n\nHow are you feeling today? 💙" }];
    }
  });
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const endRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing]);

  useEffect(() => {
    try {
      localStorage.setItem("mh_chat_history", JSON.stringify(messages));
    } catch {}
  }, [messages]);

  const sendMessage = (text) => {
    const trimmed = (text || input).trim();
    if (!trimmed) return;
    const userMsg = { id: Date.now(), role: "user", text: trimmed };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setTyping(true);
    setTimeout(() => {
      const reply = getBotResponse(trimmed);
      setTyping(false);
      setMessages((prev) => [...prev, { id: Date.now() + 1, role: "bot", text: reply }]);
    }, 1200 + Math.random() * 800);
    inputRef.current?.focus();
  };

  const clearHistory = () => {
    if (window.confirm("Clear all chat history?")) {
      const welcome = [{ id: Date.now(), role: "bot", text: "Chat cleared. I'm still here for you! How are you feeling? 💙" }];
      setMessages(welcome);
      localStorage.setItem("mh_chat_history", JSON.stringify(welcome));
    }
  };

  const bg = dark ? "#111827" : "#f0fdf4";
  const headerBg = dark ? "#1f2937" : "#ffffff";
  const inputAreaBg = dark ? "#1f2937" : "#ffffff";
  const chatBg = dark ? "#0f172a" : "#f0fdf4";

  return (
    <div style={{ fontFamily: "'DM Sans', 'Nunito', system-ui, sans-serif", background: bg, minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "0" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600&display=swap');
        @keyframes fadeSlide { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes bounce { 0%,60%,100% { transform: translateY(0); } 30% { transform: translateY(-5px); } }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: #86efac; border-radius: 9999px; }
        textarea:focus { outline: none; }
        .send-btn:hover { transform: scale(1.05); }
        .send-btn:active { transform: scale(0.95); }
        .mood-btn:hover { transform: translateY(-2px); box-shadow: 0 4px 12px rgba(0,0,0,0.1); }
        .chip:hover { transform: scale(1.02); }
      `}</style>

      <div
        style={{
          width: "100%",
          maxWidth: "480px",
          height: "100vh",
          maxHeight: "820px",
          display: "flex",
          flexDirection: "column",
          borderRadius: "24px",
          overflow: "hidden",
          boxShadow: "0 20px 60px rgba(0,0,0,0.15)",
          border: dark ? "1px solid #374151" : "1px solid #d1fae5",
        }}
      >
        {/* Header */}
        <div
          style={{
            background: headerBg,
            padding: "16px 20px",
            display: "flex",
            alignItems: "center",
            gap: "12px",
            borderBottom: dark ? "1px solid #374151" : "1px solid #d1fae5",
            flexShrink: 0,
          }}
        >
          <div
            style={{
              width: "44px",
              height: "44px",
              borderRadius: "50%",
              background: "linear-gradient(135deg, #4ade80, #22c55e)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "18px",
              fontWeight: "700",
              color: "white",
              flexShrink: 0,
              position: "relative",
            }}
          >
            S
            <span
              style={{
                position: "absolute",
                bottom: "1px",
                right: "1px",
                width: "10px",
                height: "10px",
                borderRadius: "50%",
                background: "#22c55e",
                border: "2px solid white",
              }}
            />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: "600", fontSize: "15px", color: dark ? "#f9fafb" : "#111827" }}>
              {BOT_NAME}
            </div>
            <div style={{ fontSize: "12px", color: "#22c55e", fontWeight: "500" }}>
              Mental Wellness Companion • Online
            </div>
          </div>
          <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
            <button
              onClick={clearHistory}
              title="Clear chat"
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                fontSize: "16px",
                color: dark ? "#9ca3af" : "#6b7280",
                padding: "6px",
                borderRadius: "8px",
              }}
            >
              🗑️
            </button>
            <button
              onClick={() => setDark((d) => !d)}
              title="Toggle dark mode"
              style={{
                background: dark ? "#374151" : "#f3f4f6",
                border: "none",
                cursor: "pointer",
                fontSize: "16px",
                padding: "6px 10px",
                borderRadius: "10px",
                transition: "background 0.2s",
              }}
            >
              {dark ? "☀️" : "🌙"}
            </button>
          </div>
        </div>

        {/* Mood Selector */}
        <div
          style={{
            background: dark ? "#1f2937" : "#ffffff",
            padding: "10px 16px",
            display: "flex",
            gap: "8px",
            borderBottom: dark ? "1px solid #374151" : "1px solid #d1fae5",
            flexShrink: 0,
            overflowX: "auto",
          }}
        >
          <span style={{ fontSize: "12px", color: dark ? "#9ca3af" : "#6b7280", fontWeight: "500", whiteSpace: "nowrap", display: "flex", alignItems: "center", marginRight: "4px" }}>
            Mood:
          </span>
          {MOODS.map((m) => (
            <button
              key={m.label}
              className="mood-btn"
              onClick={() => sendMessage(m.msg)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "5px",
                padding: "5px 12px",
                borderRadius: "20px",
                border: `1.5px solid ${m.color}22`,
                background: `${m.color}11`,
                cursor: "pointer",
                fontSize: "12px",
                fontWeight: "500",
                color: m.color,
                whiteSpace: "nowrap",
                transition: "all 0.2s",
                flexShrink: 0,
              }}
            >
              <span style={{ fontSize: "14px" }}>{m.emoji}</span>
              {m.label}
            </button>
          ))}
        </div>

        {/* Chat Area */}
        <div
          style={{
            flex: 1,
            overflowY: "auto",
            padding: "16px",
            background: chatBg,
          }}
        >
          {messages.map((msg) => (
            <MessageBubble key={msg.id} msg={msg} dark={dark} />
          ))}
          {typing && <TypingIndicator dark={dark} />}
          <div ref={endRef} />
        </div>

        {/* Quick Suggestions */}
        <div
          style={{
            background: inputAreaBg,
            padding: "8px 16px 4px",
            display: "flex",
            gap: "6px",
            overflowX: "auto",
            borderTop: dark ? "1px solid #374151" : "1px solid #d1fae5",
            flexShrink: 0,
          }}
        >
          {SUGGESTIONS.map((s) => (
            <button
              key={s}
              className="chip"
              onClick={() => sendMessage(s)}
              style={{
                padding: "5px 12px",
                borderRadius: "14px",
                border: dark ? "1px solid #374151" : "1px solid #bbf7d0",
                background: dark ? "#374151" : "#f0fdf4",
                color: dark ? "#d1d5db" : "#15803d",
                fontSize: "11px",
                cursor: "pointer",
                whiteSpace: "nowrap",
                transition: "all 0.15s",
                flexShrink: 0,
                fontWeight: "500",
              }}
            >
              {s}
            </button>
          ))}
        </div>

        {/* Input Area */}
        <div
          style={{
            background: inputAreaBg,
            padding: "10px 16px 16px",
            display: "flex",
            gap: "10px",
            alignItems: "flex-end",
            flexShrink: 0,
          }}
        >
          <div
            style={{
              flex: 1,
              background: dark ? "#374151" : "#f9fafb",
              borderRadius: "20px",
              border: dark ? "1px solid #4b5563" : "1px solid #d1fae5",
              padding: "10px 16px",
              display: "flex",
              alignItems: "center",
              transition: "border 0.2s",
            }}
          >
            <textarea
              ref={inputRef}
              rows={1}
              value={input}
              onChange={(e) => {
                setInput(e.target.value);
                e.target.style.height = "auto";
                e.target.style.height = Math.min(e.target.scrollHeight, 96) + "px";
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  sendMessage();
                }
              }}
              placeholder="How are you feeling today?"
              style={{
                width: "100%",
                background: "transparent",
                border: "none",
                resize: "none",
                fontFamily: "inherit",
                fontSize: "14px",
                color: dark ? "#f9fafb" : "#111827",
                lineHeight: "1.5",
                maxHeight: "96px",
                overflow: "hidden",
              }}
            />
          </div>
          <button
            className="send-btn"
            onClick={() => sendMessage()}
            disabled={!input.trim()}
            style={{
              width: "44px",
              height: "44px",
              borderRadius: "50%",
              background: input.trim()
                ? "linear-gradient(135deg, #3b82f6, #2563eb)"
                : dark ? "#374151" : "#e5e7eb",
              border: "none",
              cursor: input.trim() ? "pointer" : "not-allowed",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transition: "all 0.2s",
              flexShrink: 0,
            }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path d="M22 2L11 13" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
              <path d="M22 2L15 22L11 13L2 9L22 2Z" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>

      {/* Credit */}
      <p style={{ marginTop: "12px", fontSize: "12px", color: dark ? "#6b7280" : "#9ca3af", textAlign: "center" }}>
        Serenity — Mental Health Chatbot for Students 💙
      </p>
    </div>
  );
}
