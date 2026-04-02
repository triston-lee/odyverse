import Link from "next/link";
import { papers, tags, fields, tagRelations, fieldRelations, sources, subscriptions } from "@/lib/mock-data";

export default function AdminPage() {
  const stats = [
    { label: "论文", value: papers.length },
    { label: "Chunks", value: papers.reduce((s, p) => s + p.chunks.length, 0) },
    { label: "标签", value: tags.length },
    { label: "领域", value: fields.length },
    { label: "订阅源", value: sources.length },
  ];

  const relStats = [
    { label: "引用关系", value: 156000 },
    { label: "标签关系", value: tagRelations.length },
    { label: "领域关系", value: fieldRelations.length },
  ];

  return (
    <div>
      <h1 style={{ fontSize: 20, fontWeight: 700, marginBottom: 24 }}>数据概览</h1>

      <div className="grid-5" style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 16, marginBottom: 24 }}>
        {stats.map((s) => (
          <div key={s.label} className="card stat-card">
            <div className="stat-value">{s.value.toLocaleString()}</div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="grid-3" style={{ marginBottom: 32 }}>
        {relStats.map((s) => (
          <div key={s.label} className="card stat-card">
            <div className="stat-value">{s.value.toLocaleString()}</div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="grid-2">
        <div>
          <div className="section-header">
            <h2 className="section-title">最近添加的论文</h2>
            <Link href="/admin/papers" className="section-link">查看全部 →</Link>
          </div>
          {papers.slice(0, 3).map((p) => (
            <div key={p.id} className="card" style={{ marginBottom: 8 }}>
              <div className="card-title">{p.title}</div>
              <div className="card-subtitle">{p.authors}, {p.year}</div>
            </div>
          ))}
        </div>

        <div>
          <div className="section-header">
            <h2 className="section-title">订阅源状态</h2>
            <Link href="/admin/sources" className="section-link">查看全部 →</Link>
          </div>
          {sources.map((s) => (
            <div key={s.id} className="card" style={{ marginBottom: 8, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <div className="card-title">{s.name}</div>
                <div className="card-subtitle">上次同步: {s.lastSync}</div>
              </div>
              <span className={`status-dot status-${s.status}`} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
