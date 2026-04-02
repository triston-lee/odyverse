"use client";

import React, { useState, useRef, type FormEvent } from "react";

type Message = {
  role: "user" | "assistant";
  content: string;
};

type ChatPanelProps = {
  messages: Message[];
  onSend: (message: string) => void;
  loading?: boolean;
  placeholder?: string;
};

export function ChatPanel({ messages, onSend, loading = false, placeholder = "Ask a question..." }: ChatPanelProps) {
  const [input, setInput] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (input.trim() && !loading) {
      onSend(input.trim());
      setInput("");
    }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
      <div style={{ flex: 1, overflow: "auto", padding: 16 }}>
        {messages.map((msg, i) => (
          <div key={i} style={{ marginBottom: 12, textAlign: msg.role === "user" ? "right" : "left" }}>
            <div
              style={{
                display: "inline-block",
                padding: "8px 12px",
                borderRadius: 8,
                background: msg.role === "user" ? "#2563eb" : "#f1f5f9",
                color: msg.role === "user" ? "#fff" : "#0f172a",
                maxWidth: "80%",
              }}
            >
              {msg.content}
            </div>
          </div>
        ))}
        {loading && <div style={{ color: "#64748b" }}>Thinking...</div>}
        <div ref={bottomRef} />
      </div>
      <form onSubmit={handleSubmit} style={{ padding: 16, borderTop: "1px solid #e2e8f0", display: "flex", gap: 8 }}>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={placeholder}
          disabled={loading}
          style={{ flex: 1, padding: "8px 12px", borderRadius: 8, border: "1px solid #e2e8f0", fontSize: 14 }}
        />
        <button type="submit" disabled={loading} style={{ padding: "8px 16px", borderRadius: 8, cursor: "pointer" }}>
          Send
        </button>
      </form>
    </div>
  );
}
