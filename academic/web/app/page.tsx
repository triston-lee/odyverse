import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { chatSessions, projects, tags, fields, subscriptions } from "@/lib/mock-data";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main style={{ padding: 24, maxWidth: 1200, margin: "0 auto" }}>
        {/* Quick Actions */}
        <div style={{ display: "flex", gap: 12, marginBottom: 32 }}>
          <Link href="/chat/chat1" className="btn btn-primary">+ 新会话</Link>
          <Link href="/workspace/proj1" className="btn btn-secondary">+ 新研究项目</Link>
          <Link href="/explore" className="btn btn-secondary">图谱探索</Link>
          <Link href="/admin" className="btn btn-secondary">管理后台</Link>
        </div>

        {/* Recent Sessions + Active Projects */}
        <div className="grid-2" style={{ marginBottom: 32 }}>
          <div>
            <div className="section-header">
              <h2 className="section-title">最近会话</h2>
              <span className="section-link">查看全部 →</span>
            </div>
            {chatSessions.map((s) => (
              <Link href={`/chat/${s.id}`} key={s.id}>
                <div className="card" style={{ marginBottom: 8, cursor: "pointer" }}>
                  <div className="card-title">{s.title}</div>
                  <div className="card-subtitle">
                    <span className="badge-gray badge">{s.mode === "reading" ? "精读" : s.mode === "learning" ? "学习" : "研究"}</span>
                    {" "}{s.updatedAt}
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div>
            <div className="section-header">
              <h2 className="section-title">进行中的研究</h2>
              <span className="section-link">查看全部 →</span>
            </div>
            {projects.map((p) => (
              <Link href={`/workspace/${p.id}`} key={p.id}>
                <div className="card" style={{ marginBottom: 8, cursor: "pointer" }}>
                  <div className="card-title">{p.title}</div>
                  <div className="progress-bar" style={{ marginTop: 8 }}>
                    <div className="progress-fill" style={{ width: `${p.progress}%` }} />
                  </div>
                  <div className="card-subtitle" style={{ marginTop: 4 }}>进度 {p.progress}%</div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Hot Tags */}
        <div style={{ marginBottom: 32 }}>
          <div className="section-header">
            <h2 className="section-title">热门标签</h2>
          </div>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {tags.map((t) => (
              <Link href={`/explore?tag=${t.id}`} key={t.id}>
                <span className="badge" style={{ padding: "6px 14px", fontSize: 13, cursor: "pointer" }}>
                  #{t.name} <span style={{ opacity: 0.7 }}>{t.paperCount}篇</span>
                </span>
              </Link>
            ))}
          </div>
        </div>

        {/* Fields */}
        <div style={{ marginBottom: 32 }}>
          <div className="section-header">
            <h2 className="section-title">领域概览</h2>
          </div>
          <div className="grid-3">
            {fields.map((f) => (
              <Link href={`/explore?field=${f.id}`} key={f.id}>
                <div className="card" style={{ cursor: "pointer" }}>
                  <div className="card-title">{f.name}</div>
                  <div className="card-subtitle">{f.description}</div>
                  <div style={{ marginTop: 8, fontSize: 13, color: "var(--color-text-secondary)" }}>
                    {f.paperCount} 篇论文
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Subscription Updates */}
        <div>
          <div className="section-header">
            <h2 className="section-title">订阅更新</h2>
          </div>
          {subscriptions.filter((s) => s.newPapers > 0).map((s) => (
            <div key={s.id} className="card" style={{ marginBottom: 8 }}>
              <span style={{ fontSize: 14 }}>
                ▸ {s.newPapers} 篇新论文匹配你的 &ldquo;{s.name}&rdquo; 订阅
              </span>
            </div>
          ))}
        </div>
      </main>
    </>
  );
}
