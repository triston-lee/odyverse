"use client";

import { useState } from "react";
import { fields, getChunksGroupedByPaper } from "@/lib/mock-data";

export default function FieldsPage() {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
        <h1 style={{ fontSize: 20, fontWeight: 700 }}>领域管理</h1>
        <button className="btn btn-primary">+ 添加领域</button>
      </div>

      <table className="table">
        <thead>
          <tr>
            <th>领域</th>
            <th>描述</th>
            <th>论文数</th>
            <th>证据数</th>
            <th>操作</th>
          </tr>
        </thead>
        <tbody>
          {fields.map((f) => (
            <>
              <tr key={f.id}>
                <td><span className="badge badge-orange" style={{ fontWeight: 600 }}>{f.name}</span></td>
                <td>{f.description}</td>
                <td>{f.paperCount}</td>
                <td>{f.chunkIds.length}</td>
                <td>
                  <button className="btn btn-secondary" style={{ padding: "4px 10px", fontSize: 12 }} onClick={() => setExpandedId(expandedId === f.id ? null : f.id)}>
                    {expandedId === f.id ? "收起" : "查看"}
                  </button>
                </td>
              </tr>
              {expandedId === f.id && (
                <tr key={`${f.id}-detail`}>
                  <td colSpan={5} style={{ background: "var(--color-surface)", padding: 16 }}>
                    <h4 style={{ fontSize: 13, fontWeight: 600, marginBottom: 6 }}>📝 AI 总结</h4>
                    <p style={{ fontSize: 13, marginBottom: 12 }}>{f.summary}</p>
                    <h4 style={{ fontSize: 13, fontWeight: 600, marginBottom: 6 }}>📎 聚合来源</h4>
                    {getChunksGroupedByPaper(f.chunkIds).map(({ paper, chunks }) => (
                      <div key={paper.id} className="card" style={{ marginBottom: 6, padding: 10, fontSize: 12 }}>
                        <div style={{ fontWeight: 600 }}>📄 {paper.title} ({paper.year})</div>
                        {chunks.map((c) => (
                          <div key={c.id} style={{ marginTop: 4, paddingLeft: 12, color: "var(--color-text-secondary)", fontStyle: "italic" }}>
                            {c.section}: &ldquo;{c.content.slice(0, 100)}...&rdquo;
                          </div>
                        ))}
                      </div>
                    ))}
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
