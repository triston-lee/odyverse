"use client";

import { useState } from "react";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { chatSessions, getTagById, getChunkById, type ChatSession } from "@/lib/mock-data";

export default function ChatPage({ params }: { params: Promise<{ id: string }> }) {
  const [currentId, setCurrentId] = useState("chat1");
  const session = chatSessions.find((s) => s.id === currentId) ?? chatSessions[0];
  const [input, setInput] = useState("");

  const modeLabels = { research: "深度研究", reading: "论文精读", learning: "论文学习" };

  return (
    <>
      <Navbar />
      <div className="panel-layout">
        {/* Left: Session list */}
        <div className="panel-sidebar" style={{ padding: 12 }}>
          <div style={{ marginBottom: 12 }}>
            <input
              placeholder="搜索会话..."
              style={{ width: "100%", padding: "8px 12px", border: "1px solid var(--color-border)", borderRadius: "var(--radius-md)", fontSize: 13 }}
            />
          </div>
          {chatSessions.map((s) => (
            <div
              key={s.id}
              onClick={() => setCurrentId(s.id)}
              style={{
                padding: "10px 12px",
                borderRadius: "var(--radius-md)",
                cursor: "pointer",
                background: s.id === currentId ? "var(--color-primary-light)" : "transparent",
                color: s.id === currentId ? "var(--color-primary)" : "var(--color-text-secondary)",
                marginBottom: 2,
                fontSize: 14,
              }}
            >
              <div style={{ fontWeight: s.id === currentId ? 600 : 400 }}>{s.title}</div>
              <div style={{ fontSize: 12, opacity: 0.7 }}>{s.updatedAt}</div>
            </div>
          ))}
        </div>

        {/* Center: Chat area */}
        <div className="panel-main">
          {/* Chat header */}
          <div style={{ padding: "12px 16px", borderBottom: "1px solid var(--color-border)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontWeight: 600, fontSize: 15 }}>{session.title}</span>
            <div style={{ display: "flex", gap: 4 }}>
              {(["research", "reading", "learning"] as const).map((mode) => (
                <span
                  key={mode}
                  className={`badge ${session.mode === mode ? "" : "badge-gray"}`}
                  style={{ cursor: "pointer" }}
                >
                  {modeLabels[mode]}
                </span>
              ))}
            </div>
          </div>

          {/* Messages */}
          <div style={{ flex: 1, overflow: "auto", padding: 16 }}>
            {session.messages.map((msg, i) => (
              <div key={i} className={`chat-message chat-message-${msg.role}`}>
                <div className={`chat-bubble chat-bubble-${msg.role}`}>
                  {msg.content}
                  {msg.evidence && msg.evidence.length > 0 && (
                    <div style={{ marginTop: 8 }}>
                      {msg.evidence.map((e, j) => {
                        const result = getChunkById(e.chunkId);
                        return (
                          <span key={j} className="evidence-tag">
                            {result ? `${result.chunk.section} ①` : e.chunkId}
                          </span>
                        );
                      })}
                    </div>
                  )}
                  {msg.tags && msg.tags.length > 0 && (
                    <div style={{ marginTop: 6, display: "flex", gap: 4 }}>
                      {msg.tags.map((tid) => {
                        const tag = getTagById(tid);
                        return tag ? (
                          <span key={tid} className="badge badge-green" style={{ fontSize: 11 }}>#{tag.name}</span>
                        ) : null;
                      })}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Input */}
          <div className="chat-input-bar">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="输入问题..."
            />
            <span className="badge badge-gray" style={{ alignSelf: "center", fontSize: 12 }}>{modeLabels[session.mode]}</span>
            <button className="btn btn-primary">发送</button>
          </div>
        </div>

        {/* Right: Reference panel */}
        <div className="panel-right">
          <h3 style={{ fontSize: 14, fontWeight: 600, marginBottom: 12 }}>当前引用</h3>
          {session.messages
            .filter((m) => m.evidence && m.evidence.length > 0)
            .flatMap((m) => m.evidence!)
            .filter((e, i, arr) => arr.findIndex((x) => x.chunkId === e.chunkId) === i)
            .map((e) => {
              const result = getChunkById(e.chunkId);
              if (!result) return null;
              return (
                <div key={e.chunkId} className="card" style={{ marginBottom: 8, fontSize: 13 }}>
                  <div style={{ fontWeight: 600 }}>{result.paper.title}</div>
                  <div style={{ color: "var(--color-text-secondary)", fontSize: 12, marginBottom: 4 }}>{result.chunk.section}</div>
                  <div style={{ color: "var(--color-text-secondary)", fontStyle: "italic" }}>&ldquo;{result.chunk.content.slice(0, 100)}...&rdquo;</div>
                </div>
              );
            })}

          <h3 style={{ fontSize: 14, fontWeight: 600, marginTop: 20, marginBottom: 12 }}>相关标签</h3>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
            {Array.from(new Set(session.messages.flatMap((m) => m.tags ?? []))).map((tid) => {
              const tag = getTagById(tid);
              return tag ? <span key={tid} className="badge badge-green">#{tag.name}</span> : null;
            })}
          </div>
        </div>
      </div>
    </>
  );
}
