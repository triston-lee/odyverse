import { getPaperById, getTagById, papers } from "@/lib/mock-data";
import Link from "next/link";

export default async function PaperDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const paper = getPaperById(id);

  if (!paper) {
    return <div>论文不存在</div>;
  }

  return (
    <div>
      <Link href="/admin/papers" style={{ fontSize: 13, color: "var(--color-primary)", marginBottom: 16, display: "block" }}>← 返回论文列表</Link>

      <h1 style={{ fontSize: 20, fontWeight: 700, marginBottom: 4 }}>📄 {paper.title}</h1>
      <p style={{ color: "var(--color-text-secondary)", fontSize: 14, marginBottom: 8 }}>
        {paper.authors}, {paper.year} | 引用: {paper.citationCount.toLocaleString()}
      </p>

      <div style={{ display: "flex", gap: 4, flexWrap: "wrap", marginBottom: 16 }}>
        {paper.tags.map((tid) => { const t = getTagById(tid); return t ? <span key={tid} className="badge badge-green">#{t.name}</span> : null; })}
        {paper.fields.map((fid) => { const f = require("@/lib/mock-data").getFieldById(fid); return f ? <span key={fid} className="badge badge-orange">{f.name}</span> : null; })}
      </div>

      <div className="card" style={{ marginBottom: 20 }}>
        <h3 style={{ fontSize: 14, fontWeight: 600, marginBottom: 8 }}>摘要</h3>
        <p style={{ fontSize: 14 }}>{paper.abstract}</p>
      </div>

      <div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
          <h3 style={{ fontSize: 16, fontWeight: 600 }}>Chunks ({paper.chunks.length})</h3>
          <button className="btn btn-secondary" style={{ fontSize: 12 }}>重新切分</button>
        </div>

        {paper.chunks.map((chunk) => (
          <div key={chunk.id} className="card" style={{ marginBottom: 8 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start" }}>
              <h4 style={{ fontSize: 14, fontWeight: 600 }}>{chunk.section}</h4>
              <span className="badge badge-gray" style={{ fontSize: 11 }}>{chunk.id}</span>
            </div>
            <p style={{ fontSize: 13, marginTop: 6, color: "var(--color-text-secondary)", fontStyle: "italic" }}>
              &ldquo;{chunk.content}&rdquo;
            </p>
            {(chunk.usedByTags.length > 0 || chunk.usedByRelations.length > 0) && (
              <div style={{ marginTop: 8, fontSize: 12, color: "var(--color-text-secondary)" }}>
                被引用于:{" "}
                {chunk.usedByTags.map((tid) => { const t = getTagById(tid); return t ? <span key={tid} className="badge badge-green" style={{ fontSize: 10, marginRight: 4 }}>#{t.name}</span> : null; })}
                {chunk.usedByRelations.length > 0 && <span className="badge" style={{ fontSize: 10 }}>{chunk.usedByRelations.length} 条关系</span>}
              </div>
            )}
          </div>
        ))}
      </div>

      <div style={{ marginTop: 20, display: "flex", gap: 8 }}>
        <button className="btn btn-secondary">编辑论文信息</button>
        <button className="btn btn-secondary" style={{ color: "var(--color-error)" }}>删除</button>
      </div>
    </div>
  );
}
