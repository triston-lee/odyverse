import { sources } from "@/lib/mock-data";

export default function SourcesPage() {
  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
        <h1 style={{ fontSize: 20, fontWeight: 700 }}>订阅源管理</h1>
        <button className="btn btn-primary">+ 添加订阅源</button>
      </div>

      <table className="table">
        <thead>
          <tr>
            <th>名称</th>
            <th>类型</th>
            <th>频率</th>
            <th>上次同步</th>
            <th>状态</th>
            <th>操作</th>
          </tr>
        </thead>
        <tbody>
          {sources.map((s) => (
            <tr key={s.id}>
              <td style={{ fontWeight: 500 }}>{s.name}</td>
              <td><span className="badge badge-gray">{s.type === "api" ? "API" : "爬虫"}</span></td>
              <td>{s.frequency}</td>
              <td>{s.lastSync}</td>
              <td>
                <span className={`status-dot status-${s.status}`} />
                {s.status === "active" ? "活跃" : s.status === "warning" ? "警告" : "停止"}
              </td>
              <td>
                <div style={{ display: "flex", gap: 4 }}>
                  <button className="btn btn-secondary" style={{ padding: "4px 10px", fontSize: 12 }}>编辑</button>
                  <button className="btn btn-secondary" style={{ padding: "4px 10px", fontSize: 12 }}>同步</button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
