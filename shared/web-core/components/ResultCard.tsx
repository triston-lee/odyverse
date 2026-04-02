import React, { type ReactNode } from "react";

type ResultCardProps = {
  title: string;
  subtitle?: string;
  description?: string;
  metadata?: Record<string, string>;
  actions?: ReactNode;
  onClick?: () => void;
};

export function ResultCard({ title, subtitle, description, metadata, actions, onClick }: ResultCardProps) {
  return (
    <div
      onClick={onClick}
      style={{
        padding: 16,
        borderRadius: 8,
        border: "1px solid #e2e8f0",
        cursor: onClick ? "pointer" : "default",
        marginBottom: 8,
      }}
    >
      <h3 style={{ margin: 0, fontSize: 16 }}>{title}</h3>
      {subtitle && <p style={{ margin: "4px 0 0", fontSize: 14, color: "#64748b" }}>{subtitle}</p>}
      {description && <p style={{ margin: "8px 0 0", fontSize: 14 }}>{description}</p>}
      {metadata && (
        <div style={{ marginTop: 8, display: "flex", gap: 12, fontSize: 12, color: "#64748b" }}>
          {Object.entries(metadata).map(([k, v]) => (
            <span key={k}>{k}: {v}</span>
          ))}
        </div>
      )}
      {actions && <div style={{ marginTop: 12 }}>{actions}</div>}
    </div>
  );
}
