"use client";

import { useState, useCallback } from "react";

type Message = {
  role: "user" | "assistant";
  content: string;
};

type UseChatOptions = {
  apiUrl: string;
};

export function useChat({ apiUrl }: UseChatOptions) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);

  const send = useCallback(
    async (content: string) => {
      const userMsg: Message = { role: "user", content };
      setMessages((prev) => [...prev, userMsg]);
      setLoading(true);

      try {
        const res = await fetch(apiUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ messages: [...messages, userMsg] }),
        });
        const data = await res.json();
        setMessages((prev) => [...prev, { role: "assistant", content: data.content }]);
      } finally {
        setLoading(false);
      }
    },
    [apiUrl, messages],
  );

  return { messages, loading, send };
}
