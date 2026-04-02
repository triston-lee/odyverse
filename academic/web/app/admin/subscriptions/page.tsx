import { subscriptions, sources } from "@/lib/mock-data";

export default function SubscriptionsPage() {
  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
        <h1 style={{ fontSize: 20, fontWeight: 700 }}>订阅管理</h1>
        <button className="btn btn-primary">+ 新建订阅</button>
      </div>

      <table className="table">
        <thead>
          <tr>
            <th>名称</th>
            <th>关键词</th>
            <th>来源</th>
            <th>频率</th>
            <th>新论文</th>
            <th>状态</th>
            <th>操作</th>
          </tr>
        </thead>
        <tbody>
          {subscriptions.map((s) => {
            const source = sources.find((src) => src.id === s.sourceId);
            return (
              <tr key={s.id}>
                <td style={{ fontWeight: 500 }}>{s.name}</td>
                <td>
                  <div style={{ display: "flex", gap: 4 }}>
                    {s.keywords.map((k) => <span key={k} className="badge badge-gray" style={{ fontSize: 11 }}>{k}</span>)}
                  </div>
                </td>
                <td>{source?.name}</td>
                <td>{s.frequency}</td>
                <td>
                  {s.newPapers > 0 ? (
                    <span className="badge" style={{ fontSize: 11 }}>{s.newPapers} 篇</span>
                  ) : (
                    <span style={{ color: "var(--color-text-secondary)", fontSize: 13 }}>—</span>
                  )}
                </td>
                <td>
                  <span className={`status-dot status-${s.status === "active" ? "active" : "inactive"}`} />
                  {s.status === "active" ? "活跃" : "暂停"}
                </td>
                <td>
                  <div style={{ display: "flex", gap: 4 }}>
                    <button className="btn btn-secondary" style={{ padding: "4px 10px", fontSize: 12 }}>编辑</button>
                    <button className="btn btn-secondary" style={{ padding: "4px 10px", fontSize: 12 }}>
                      {s.status === "active" ? "暂停" : "恢复"}
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
