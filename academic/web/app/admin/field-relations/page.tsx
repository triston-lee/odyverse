"use client";

import { useState } from "react";
import { fieldRelations, getFieldById, getChunksGroupedByPaper } from "@/lib/mock-data";

export default function FieldRelationsPage() {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
        <h1 style={{ fontSize: 20, fontWeight: 700 }}>领域关系</h1>
        <button className="btn btn-secondary">AI 批量发现</button>
      </div>

      <table className="table">
        <thead>
          <tr>
            <th>源领域</th>
            <th>关系</th>
            <th>目标领域</th>
            <th>证据数</th>
            <th>操作</th>
          </tr>
        </thead>
        <tbody>
          {fieldRelations.map((r) => {
            const source = getFieldById(r.sourceFieldId);
            const target = getFieldById(r.targetFieldId);
            return (
              <>
                <tr key={r.id}>
                  <td><span className="badge badge-orange">{source?.name}</span></td>
                  <td><span className="badge badge-gray">{r.relationType}</span></td>
                  <td><span className="badge badge-orange">{target?.name}</span></td>
                  <td>{r.chunkIds.length}</td>
                  <td>
                    <button className="btn btn-secondary" style={{ padding: "4px 10px", fontSize: 12 }} onClick={() => setExpandedId(expandedId === r.id ? null : r.id)}>
                      {expandedId === r.id ? "收起" : "查看"}
                    </button>
                  </td>
                </tr>
                {expandedId === r.id && (
                  <tr key={`${r.id}-detail`}>
                    <td colSpan={5} style={{ background: "var(--color-surface)", padding: 16 }}>
                      <h4 style={{ fontSize: 13, fontWeight: 600, marginBottom: 6 }}>📝 AI 总结</h4>
                      <p style={{ fontSize: 13, marginBottom: 12 }}>{r.summary}</p>
                      <h4 style={{ fontSize: 13, fontWeight: 600, marginBottom: 6 }}>📎 支撑证据</h4>
                      {getChunksGroupedByPaper(r.chunkIds).map(({ paper, chunks }) => (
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
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
