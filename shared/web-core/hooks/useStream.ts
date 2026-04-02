"use client";

import { useState, useCallback } from "react";

type UseStreamOptions = {
  apiUrl: string;
};

export function useStream({ apiUrl }: UseStreamOptions) {
  const [content, setContent] = useState("");
  const [streaming, setStreaming] = useState(false);

  const start = useCallback(
    async (body: unknown) => {
      setContent("");
      setStreaming(true);

      try {
        const res = await fetch(apiUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body),
        });

        const reader = res.body?.getReader();
        const decoder = new TextDecoder();

        if (reader) {
          while (true) {
            const { done, value } = await reader.read();
            if (done) break;
            setContent((prev) => prev + decoder.decode(value, { stream: true }));
          }
        }
      } finally {
        setStreaming(false);
      }
    },
    [apiUrl],
  );

  return { content, streaming, start };
}
