import { papers, getTagById, getFieldById } from "@/lib/mock-data";
import Link from "next/link";

export default function PapersPage() {
  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
        <h1 style={{ fontSize: 20, fontWeight: 700 }}>论文列表</h1>
        <div style={{ display: "flex", gap: 8 }}>
          <button className="btn btn-primary">+ 添加</button>
          <button className="btn btn-secondary">导入</button>
          <button className="btn btn-secondary">导出</button>
        </div>
      </div>

      <table className="table">
        <thead>
          <tr>
            <th>标题</th>
            <th>作者</th>
            <th>年份</th>
            <th>引用</th>
            <th>Chunks</th>
            <th>标签</th>
            <th>领域</th>
            <th>操作</th>
          </tr>
        </thead>
        <tbody>
          {papers.map((p) => (
            <tr key={p.id}>
              <td style={{ fontWeight: 500 }}>
                <Link href={`/admin/papers/${p.id}`} style={{ color: "var(--color-primary)" }}>{p.title}</Link>
              </td>
              <td>{p.authors}</td>
              <td>{p.year}</td>
              <td>{p.citationCount.toLocaleString()}</td>
              <td>{p.chunks.length}</td>
              <td>
                <div style={{ display: "flex", gap: 4, flexWrap: "wrap" }}>
                  {p.tags.map((tid) => { const t = getTagById(tid); return t ? <span key={tid} className="badge badge-green" style={{ fontSize: 11 }}>#{t.name}</span> : null; })}
                </div>
              </td>
              <td>
                <div style={{ display: "flex", gap: 4, flexWrap: "wrap" }}>
                  {p.fields.map((fid) => { const f = getFieldById(fid); return f ? <span key={fid} className="badge badge-orange" style={{ fontSize: 11 }}>{f.name}</span> : null; })}
                </div>
              </td>
              <td><button className="btn btn-secondary" style={{ padding: "4px 10px", fontSize: 12 }}>编辑</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
