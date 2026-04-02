import React from "react";

type MarkdownRendererProps = {
  content: string;
};

export function MarkdownRenderer({ content }: MarkdownRendererProps) {
  // Placeholder - integrate a markdown library (e.g., react-markdown) later
  return (
    <div style={{ fontSize: 14, lineHeight: 1.6, whiteSpace: "pre-wrap" }}>
      {content}
    </div>
  );
}
