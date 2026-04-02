"use client";

import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import {
  papers, tags, fields, citations, tagRelations, fieldRelations,
  getTagById, getFieldById, getPaperById, getChunksGroupedByPaper,
  type Tag, type Field, type Paper,
} from "@/lib/mock-data";

type SelectedNode =
  | { type: "paper"; data: Paper }
  | { type: "tag"; data: Tag }
  | { type: "field"; data: Field }
  | null;

type SelectedEdge =
  | { type: "citation"; source: Paper; target: Paper }
  | { type: "tag-relation"; data: typeof tagRelations[number] }
  | { type: "field-relation"; data: typeof fieldRelations[number] }
  | null;

export default function ExplorePage() {
  const [selected, setSelected] = useState<SelectedNode>(null);
  const [selectedEdge, setSelectedEdge] = useState<SelectedEdge>(null);
  const [layers, setLayers] = useState({ papers: true, tags: true, fields: true });
  const [edgeTypes, setEdgeTypes] = useState({ citations: true, tagRelations: true, fieldRelations: true, paperTag: false, paperField: false });
  const [searchQuery, setSearchQuery] = useState("");

  const toggleLayer = (key: keyof typeof layers) => setLayers((p) => ({ ...p, [key]: !p[key] }));
  const toggleEdge = (key: keyof typeof edgeTypes) => setEdgeTypes((p) => ({ ...p, [key]: !p[key] }));

  return (
    <>
      <Navbar />
      <div className="panel-layout">
        {/* Main graph area */}
        <div className="panel-main" style={{ position: "relative" }}>
          {/* Search bar */}
          <div style={{ padding: "16px 20px", borderBottom: "1px solid var(--color-border)" }}>
            <input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="搜索论文 / 标签 / 领域..."
              style={{ width: "100%", padding: "10px 14px", border: "1px solid var(--color-border)", borderRadius: "var(--radius-md)", fontSize: 14 }}
            />
          </div>

          {/* Graph visualization placeholder */}
          <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", position: "relative", background: "var(--color-surface)" }}>
            {/* Simulated graph nodes */}
            <div style={{ position: "relative", width: 700, height: 450 }}>
              {/* Field nodes */}
              {layers.fields && fields.map((f, i) => (
                <div
                  key={f.id}
                  onClick={() => { setSelected({ type: "field", data: f }); setSelectedEdge(null); }}
                  style={{
                    position: "absolute",
                    left: 80 + i * 250,
                    top: 20,
                    padding: "8px 16px",
                    background: selected?.type === "field" && selected.data.id === f.id ? "#ea580c" : "#ffedd5",
                    color: selected?.type === "field" && selected.data.id === f.id ? "#fff" : "#ea580c",
                    borderRadius: "var(--radius-lg)",
                    fontSize: 13,
                    fontWeight: 600,
                    cursor: "pointer",
                    border: "2px solid #ea580c",
                    zIndex: 2,
                  }}
                >
                  {f.name}
                </div>
              ))}

              {/* Tag nodes */}
              {layers.tags && tags.slice(0, 6).map((t, i) => (
                <div
                  key={t.id}
                  onClick={() => { setSelected({ type: "tag", data: t }); setSelectedEdge(null); }}
                  style={{
                    position: "absolute",
                    left: 30 + (i % 3) * 220,
                    top: 120 + Math.floor(i / 3) * 80,
                    padding: "6px 14px",
                    background: selected?.type === "tag" && selected.data.id === t.id ? "#16a34a" : "#dcfce7",
                    color: selected?.type === "tag" && selected.data.id === t.id ? "#fff" : "#16a34a",
                    borderRadius: "9999px",
                    fontSize: 12,
                    fontWeight: 600,
                    cursor: "pointer",
                    border: "2px solid #16a34a",
                    zIndex: 2,
                  }}
                >
                  #{t.name}
                </div>
              ))}

              {/* Paper nodes */}
              {layers.papers && papers.map((p, i) => {
                const size = Math.min(Math.max(p.citationCount / 2000, 40), 90);
                return (
                  <div
                    key={p.id}
                    onClick={() => { setSelected({ type: "paper", data: p }); setSelectedEdge(null); }}
                    style={{
                      position: "absolute",
                      left: 50 + (i % 3) * 210,
                      top: 280 + Math.floor(i / 3) * 90,
                      width: size,
                      height: size,
                      background: selected?.type === "paper" && selected.data.id === p.id ? "#2563eb" : "#dbeafe",
                      color: selected?.type === "paper" && selected.data.id === p.id ? "#fff" : "#2563eb",
                      borderRadius: "50%",
                      fontSize: 10,
                      fontWeight: 600,
                      cursor: "pointer",
                      border: "2px solid #2563eb",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      textAlign: "center",
                      padding: 4,
                      lineHeight: 1.2,
                      zIndex: 2,
                    }}
                  >
                    {p.title.split(" ").slice(0, 3).join(" ")}
                  </div>
                );
              })}

              {/* Legend */}
              <div style={{ position: "absolute", bottom: 0, left: 0, display: "flex", gap: 16, fontSize: 12, color: "var(--color-text-secondary)" }}>
                <span><span style={{ display: "inline-block", width: 12, height: 12, borderRadius: "50%", background: "#dbeafe", border: "2px solid #2563eb", verticalAlign: "middle", marginRight: 4 }} />论文</span>
                <span><span style={{ display: "inline-block", width: 12, height: 12, borderRadius: "50%", background: "#dcfce7", border: "2px solid #16a34a", verticalAlign: "middle", marginRight: 4 }} />标签</span>
                <span><span style={{ display: "inline-block", width: 12, height: 12, borderRadius: "50%", background: "#ffedd5", border: "2px solid #ea580c", verticalAlign: "middle", marginRight: 4 }} />领域</span>
              </div>
            </div>

            {/* Zoom controls */}
            <div style={{ position: "absolute", bottom: 16, right: 16, display: "flex", gap: 4 }}>
              <button className="btn btn-secondary" style={{ padding: "6px 10px" }}>🔍+</button>
              <button className="btn btn-secondary" style={{ padding: "6px 10px" }}>🔍-</button>
              <button className="btn btn-secondary" style={{ padding: "6px 10px" }}>居中</button>
            </div>
          </div>

          {/* Detail panel at bottom */}
          {selected && (
            <div style={{ borderTop: "1px solid var(--color-border)", padding: 20, maxHeight: 300, overflow: "auto" }}>
              {selected.type === "paper" && (
                <div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start" }}>
                    <div>
                      <h3 style={{ fontSize: 16, fontWeight: 600 }}>📄 {selected.data.title}</h3>
                      <p style={{ fontSize: 13, color: "var(--color-text-secondary)", marginTop: 4 }}>
                        {selected.data.authors}, {selected.data.year} | 引用: {selected.data.citationCount.toLocaleString()}
                      </p>
                    </div>
                    <button onClick={() => setSelected(null)} style={{ background: "none", border: "none", cursor: "pointer", fontSize: 18 }}>✕</button>
                  </div>
                  <div style={{ marginTop: 8, display: "flex", gap: 4, flexWrap: "wrap" }}>
                    {selected.data.tags.map((tid) => {
                      const t = getTagById(tid);
                      return t ? <span key={tid} className="badge badge-green">#{t.name}</span> : null;
                    })}
                    {selected.data.fields.map((fid) => {
                      const f = getFieldById(fid);
                      return f ? <span key={fid} className="badge badge-orange">{f.name}</span> : null;
                    })}
                  </div>
                  <p style={{ fontSize: 13, marginTop: 8 }}>{selected.data.abstract}</p>
                  <div style={{ marginTop: 12, display: "flex", gap: 8 }}>
                    <button className="btn btn-primary" style={{ fontSize: 12, padding: "6px 12px" }}>精读此论文</button>
                    <button className="btn btn-secondary" style={{ fontSize: 12, padding: "6px 12px" }}>查看引用</button>
                    <button className="btn btn-secondary" style={{ fontSize: 12, padding: "6px 12px" }}>展开邻居</button>
                  </div>
                </div>
              )}

              {selected.type === "tag" && (() => {
                const grouped = getChunksGroupedByPaper(selected.data.chunkIds);
                return (
                  <div>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start" }}>
                      <div>
                        <h3 style={{ fontSize: 16, fontWeight: 600 }}>🏷️ #{selected.data.name}</h3>
                        <p style={{ fontSize: 13, color: "var(--color-text-secondary)", marginTop: 4 }}>
                          关联论文: {selected.data.paperCount} 篇 | 支撑证据: {selected.data.chunkIds.length} 条
                        </p>
                      </div>
                      <button onClick={() => setSelected(null)} style={{ background: "none", border: "none", cursor: "pointer", fontSize: 18 }}>✕</button>
                    </div>
                    <div style={{ marginTop: 8, padding: 12, background: "var(--color-surface)", borderRadius: "var(--radius-md)", fontSize: 13 }}>
                      📝 {selected.data.summary}
                    </div>
                    <div style={{ marginTop: 12 }}>
                      <h4 style={{ fontSize: 13, fontWeight: 600, marginBottom: 8 }}>📎 聚合来源 ({selected.data.chunkIds.length} chunks → {grouped.length} papers)</h4>
                      {grouped.map(({ paper, chunks }) => (
                        <div key={paper.id} className="card" style={{ marginBottom: 6, padding: 10, fontSize: 13 }}>
                          <div style={{ fontWeight: 600 }}>📄 {paper.title} ({paper.year})</div>
                          {chunks.map((c) => (
                            <div key={c.id} style={{ marginTop: 4, paddingLeft: 12, color: "var(--color-text-secondary)", fontStyle: "italic", fontSize: 12 }}>
                              {c.section}: &ldquo;{c.content.slice(0, 80)}...&rdquo;
                            </div>
                          ))}
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })()}

              {selected.type === "field" && (() => {
                const grouped = getChunksGroupedByPaper(selected.data.chunkIds);
                return (
                  <div>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start" }}>
                      <div>
                        <h3 style={{ fontSize: 16, fontWeight: 600 }}>🔬 {selected.data.name}</h3>
                        <p style={{ fontSize: 13, color: "var(--color-text-secondary)", marginTop: 4 }}>
                          {selected.data.description} | {selected.data.paperCount} 篇论文
                        </p>
                      </div>
                      <button onClick={() => setSelected(null)} style={{ background: "none", border: "none", cursor: "pointer", fontSize: 18 }}>✕</button>
                    </div>
                    <div style={{ marginTop: 8, padding: 12, background: "var(--color-surface)", borderRadius: "var(--radius-md)", fontSize: 13 }}>
                      📝 {selected.data.summary}
                    </div>
                    <div style={{ marginTop: 12 }}>
                      <h4 style={{ fontSize: 13, fontWeight: 600, marginBottom: 8 }}>📎 聚合来源</h4>
                      {grouped.map(({ paper, chunks }) => (
                        <div key={paper.id} className="card" style={{ marginBottom: 6, padding: 10, fontSize: 13 }}>
                          <div style={{ fontWeight: 600 }}>📄 {paper.title} ({paper.year})</div>
                          {chunks.map((c) => (
                            <div key={c.id} style={{ marginTop: 4, paddingLeft: 12, color: "var(--color-text-secondary)", fontStyle: "italic", fontSize: 12 }}>
                              {c.section}: &ldquo;{c.content.slice(0, 80)}...&rdquo;
                            </div>
                          ))}
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })()}
            </div>
          )}
        </div>

        {/* Right: Layer controls + filters */}
        <div className="panel-right" style={{ width: 240 }}>
          <h3 style={{ fontSize: 13, fontWeight: 700, marginBottom: 12, color: "var(--color-text-secondary)", textTransform: "uppercase", letterSpacing: "0.05em" }}>图层控制</h3>
          {([["papers", "论文 (蓝)", "#2563eb"], ["tags", "标签 (绿)", "#16a34a"], ["fields", "领域 (橙)", "#ea580c"]] as const).map(([key, label, color]) => (
            <label key={key} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8, fontSize: 13, cursor: "pointer" }}>
              <input type="checkbox" checked={layers[key]} onChange={() => toggleLayer(key)} />
              <span style={{ width: 10, height: 10, borderRadius: "50%", background: color, display: "inline-block" }} />
              {label}
            </label>
          ))}

          <h3 style={{ fontSize: 13, fontWeight: 700, marginTop: 20, marginBottom: 12, color: "var(--color-text-secondary)", textTransform: "uppercase", letterSpacing: "0.05em" }}>边类型</h3>
          {([["citations", "引用关系"], ["tagRelations", "标签关系"], ["fieldRelations", "领域关系"], ["paperTag", "论文-标签"], ["paperField", "论文-领域"]] as const).map(([key, label]) => (
            <label key={key} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8, fontSize: 13, cursor: "pointer" }}>
              <input type="checkbox" checked={edgeTypes[key]} onChange={() => toggleEdge(key)} />
              {label}
            </label>
          ))}

          <h3 style={{ fontSize: 13, fontWeight: 700, marginTop: 20, marginBottom: 12, color: "var(--color-text-secondary)", textTransform: "uppercase", letterSpacing: "0.05em" }}>筛选</h3>
          <div style={{ fontSize: 13, marginBottom: 12 }}>
            <label style={{ display: "block", marginBottom: 4, color: "var(--color-text-secondary)" }}>年份</label>
            <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
              <input type="number" defaultValue={2020} style={{ width: 70, padding: "4px 8px", border: "1px solid var(--color-border)", borderRadius: "var(--radius-sm)", fontSize: 13 }} />
              <span>—</span>
              <input type="number" defaultValue={2025} style={{ width: 70, padding: "4px 8px", border: "1px solid var(--color-border)", borderRadius: "var(--radius-sm)", fontSize: 13 }} />
            </div>
          </div>
          <div style={{ fontSize: 13, marginBottom: 12 }}>
            <label style={{ display: "block", marginBottom: 4, color: "var(--color-text-secondary)" }}>最少引用</label>
            <input type="number" defaultValue={100} style={{ width: "100%", padding: "4px 8px", border: "1px solid var(--color-border)", borderRadius: "var(--radius-sm)", fontSize: 13 }} />
          </div>
          <div style={{ fontSize: 13 }}>
            <label style={{ display: "block", marginBottom: 4, color: "var(--color-text-secondary)" }}>领域</label>
            <select style={{ width: "100%", padding: "4px 8px", border: "1px solid var(--color-border)", borderRadius: "var(--radius-sm)", fontSize: 13 }}>
              <option>全部</option>
              {fields.map((f) => <option key={f.id}>{f.name}</option>)}
            </select>
          </div>
        </div>
      </div>
    </>
  );
}
