"use client";

import { useState } from "react";
import { tags, getChunksGroupedByPaper } from "@/lib/mock-data";

export default function TagsPage() {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
        <h1 style={{ fontSize: 20, fontWeight: 700 }}>标签管理</h1>
        <div style={{ display: "flex", gap: 8 }}>
          <button className="btn btn-primary">+ 手动添加</button>
          <button className="btn btn-secondary">AI 批量提取</button>
        </div>
      </div>

      <table className="table">
        <thead>
          <tr>
            <th>标签</th>
            <th>关联论文</th>
            <th>证据数</th>
            <th>AI 总结</th>
            <th>操作</th>
          </tr>
        </thead>
        <tbody>
          {tags.map((t) => (
            <>
              <tr key={t.id}>
                <td><span className="badge badge-green" style={{ fontWeight: 600 }}>#{t.name}</span></td>
                <td>{t.paperCount}</td>
                <td>{t.chunkIds.length}</td>
                <td>{t.summary ? <span className="badge badge-green" style={{ fontSize: 11 }}>✅ 已生成</span> : <span className="badge" style={{ fontSize: 11, background: "#fef3c7", color: "#92400e" }}>⚠ 缺失</span>}</td>
                <td>
                  <button
                    className="btn btn-secondary"
                    style={{ padding: "4px 10px", fontSize: 12 }}
                    onClick={() => setExpandedId(expandedId === t.id ? null : t.id)}
                  >
                    {expandedId === t.id ? "收起" : "查看"}
                  </button>
                </td>
              </tr>
              {expandedId === t.id && (
                <tr key={`${t.id}-detail`}>
                  <td colSpan={5} style={{ background: "var(--color-surface)", padding: 16 }}>
                    <div style={{ marginBottom: 12 }}>
                      <h4 style={{ fontSize: 13, fontWeight: 600, marginBottom: 6 }}>📝 AI 总结</h4>
                      <p style={{ fontSize: 13 }}>{t.summary}</p>
                    </div>
                    <div>
                      <h4 style={{ fontSize: 13, fontWeight: 600, marginBottom: 6 }}>📎 支撑证据</h4>
                      {getChunksGroupedByPaper(t.chunkIds).map(({ paper, chunks }) => (
                        <div key={paper.id} className="card" style={{ marginBottom: 6, padding: 10, fontSize: 12 }}>
                          <div style={{ fontWeight: 600 }}>📄 {paper.title} ({paper.year})</div>
                          {chunks.map((c) => (
                            <div key={c.id} style={{ marginTop: 4, paddingLeft: 12, color: "var(--color-text-secondary)", fontStyle: "italic" }}>
                              {c.section}: &ldquo;{c.content.slice(0, 100)}...&rdquo;
                            </div>
                          ))}
                        </div>
                      ))}
                    </div>
                    <div style={{ marginTop: 12, display: "flex", gap: 8 }}>
                      <button className="btn btn-secondary" style={{ fontSize: 12 }}>编辑总结</button>
                      <button className="btn btn-secondary" style={{ fontSize: 12 }}>管理证据</button>
                      <button className="btn btn-secondary" style={{ fontSize: 12 }}>重新生成</button>
                    </div>
                  </td>
                </tr>
              )}
            </>
          ))}
        </tbody>
      </table>
    </div>
  );
}
