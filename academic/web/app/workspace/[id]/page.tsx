"use client";

import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { projects, getPaperById, getTagById } from "@/lib/mock-data";

export default function WorkspacePage() {
  const [currentId, setCurrentId] = useState("proj1");
  const project = projects.find((p) => p.id === currentId) ?? projects[0];

  const stepIcons = { done: "✅", running: "🔄", pending: "⬜" };

  return (
    <>
      <Navbar />
      <div className="panel-layout">
        {/* Left: Project list */}
        <div className="panel-sidebar" style={{ padding: 12 }}>
          <h3 style={{ fontSize: 14, fontWeight: 600, padding: "8px 12px" }}>研究项目</h3>
          {projects.map((p) => (
            <div
              key={p.id}
              onClick={() => setCurrentId(p.id)}
              style={{
                padding: "10px 12px",
                borderRadius: "var(--radius-md)",
                cursor: "pointer",
                background: p.id === currentId ? "var(--color-primary-light)" : "transparent",
                marginBottom: 2,
                fontSize: 14,
              }}
            >
              <div style={{ fontWeight: p.id === currentId ? 600 : 400 }}>{p.title}</div>
              <div className="progress-bar" style={{ marginTop: 4 }}>
                <div className="progress-fill" style={{ width: `${p.progress}%` }} />
              </div>
              <div style={{ fontSize: 12, color: "var(--color-text-secondary)", marginTop: 2 }}>{p.progress}%</div>
            </div>
          ))}
          <button className="btn btn-secondary" style={{ width: "100%", marginTop: 8, justifyContent: "center" }}>+ 新项目</button>
        </div>

        {/* Center: Progress + Logs */}
        <div className="panel-main" style={{ padding: 24 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
            <h2 style={{ fontSize: 18, fontWeight: 700 }}>{project.title}</h2>
            <div style={{ display: "flex", gap: 8 }}>
              <button className="btn btn-secondary">暂停</button>
              <button className="btn btn-secondary">设置</button>
              <button className="btn btn-primary">导出</button>
            </div>
          </div>

          {/* Progress */}
          <div className="card" style={{ marginBottom: 20 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
              <div className="progress-bar" style={{ flex: 1 }}>
                <div className="progress-fill" style={{ width: `${project.progress}%` }} />
              </div>
              <span style={{ fontWeight: 600, fontSize: 14 }}>{project.progress}%</span>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))", gap: 8 }}>
              {project.steps.map((step, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 13 }}>
                  <span>{stepIcons[step.status]}</span>
                  <span>{step.name}</span>
                  {step.detail && <span style={{ color: "var(--color-text-secondary)", fontSize: 12 }}>({step.detail})</span>}
                </div>
              ))}
            </div>
          </div>

          {/* AI Research Log */}
          <div className="card" style={{ marginBottom: 20 }}>
            <h3 style={{ fontSize: 14, fontWeight: 600, marginBottom: 12 }}>AI 研究日志</h3>
            <div style={{ maxHeight: 300, overflow: "auto" }}>
              {project.logs.map((log, i) => (
                <div key={i} className="log-entry">
                  <span className="log-time">{log.time}</span>
                  <span>{log.content}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Output */}
          <div className="card">
            <h3 style={{ fontSize: 14, fontWeight: 600, marginBottom: 12 }}>当前产出</h3>
            <div style={{ display: "flex", gap: 8 }}>
              <button className="btn btn-secondary">查看初稿</button>
              <button className="btn btn-secondary">分析报告</button>
              <button className="btn btn-secondary">知识图谱</button>
              <button className="btn btn-secondary">引用列表</button>
            </div>
          </div>

          {/* Input */}
          <div className="chat-input-bar" style={{ padding: "16px 0", borderTop: "none" }}>
            <input placeholder="给 AI 补充指令..." />
            <button className="btn btn-primary">发送</button>
          </div>
        </div>

        {/* Right: Resources panel */}
        <div className="panel-right">
          <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
            <span className="badge" style={{ cursor: "pointer" }}>列表</span>
            <span className="badge badge-gray" style={{ cursor: "pointer" }}>图谱</span>
          </div>

          <h3 style={{ fontSize: 14, fontWeight: 600, marginBottom: 8 }}>论文 ({project.paperIds.length})</h3>
          {project.paperIds.map((pid) => {
            const paper = getPaperById(pid);
            if (!paper) return null;
            return (
              <div key={pid} className="card" style={{ marginBottom: 6, padding: 10, fontSize: 13 }}>
                <div style={{ fontWeight: 600 }}>{paper.title}</div>
                <div style={{ color: "var(--color-text-secondary)", fontSize: 12 }}>{paper.authors}, {paper.year}</div>
              </div>
            );
          })}

          <h3 style={{ fontSize: 14, fontWeight: 600, marginTop: 20, marginBottom: 8 }}>标签 ({project.tagIds.length})</h3>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
            {project.tagIds.map((tid) => {
              const tag = getTagById(tid);
              return tag ? <span key={tid} className="badge badge-green">#{tag.name}</span> : null;
            })}
          </div>

          <h3 style={{ fontSize: 14, fontWeight: 600, marginTop: 20, marginBottom: 8 }}>大纲</h3>
          <div className="card" style={{ fontSize: 13, color: "var(--color-text-secondary)" }}>
            大纲将在分析完成后自动生成
          </div>
        </div>
      </div>
    </>
  );
}
