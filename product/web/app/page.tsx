"use client";

import { AppLayout, ChatPanel, SearchBar } from "@odyverse/web-core";
import { useChat } from "@odyverse/web-core";

export default function Home() {
  const { messages, loading, send } = useChat({ apiUrl: "/api/chat" });

  return (
    <AppLayout
      header={<h1 style={{ margin: 0, fontSize: 18 }}>Odyverse Product</h1>}
      sidebar={
        <div style={{ padding: 16 }}>
          <h2 style={{ fontSize: 14, color: "#64748b", marginTop: 0 }}>Product Explorer</h2>
          <SearchBar placeholder="Search products..." onSearch={(q) => send(q)} />
        </div>
      }
    >
      <ChatPanel messages={messages} loading={loading} onSend={send} placeholder="Ask about a product..." />
    </AppLayout>
  );
}
