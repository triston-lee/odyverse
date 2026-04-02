"use client";

import React, { useState, type ReactNode } from "react";

type AppLayoutProps = {
  sidebar?: ReactNode;
  children: ReactNode;
  header?: ReactNode;
};

export function AppLayout({ sidebar, children, header }: AppLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div style={{ display: "flex", height: "100vh" }}>
      {sidebar && sidebarOpen && (
        <aside style={{ width: 280, borderRight: "1px solid #e2e8f0", overflow: "auto" }}>
          {sidebar}
        </aside>
      )}
      <main style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
        {header && <header style={{ borderBottom: "1px solid #e2e8f0", padding: "12px 16px" }}>{header}</header>}
        <div style={{ flex: 1, overflow: "auto" }}>{children}</div>
      </main>
    </div>
  );
}
