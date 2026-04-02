"use client";

import React, { useState, type FormEvent } from "react";

type SearchBarProps = {
  placeholder?: string;
  onSearch: (query: string) => void;
};

export function SearchBar({ placeholder = "Search...", onSearch }: SearchBarProps) {
  const [query, setQuery] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (query.trim()) onSearch(query.trim());
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: "flex", gap: 8 }}>
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={placeholder}
        style={{
          flex: 1,
          padding: "8px 12px",
          borderRadius: 8,
          border: "1px solid #e2e8f0",
          fontSize: 14,
        }}
      />
      <button type="submit" style={{ padding: "8px 16px", borderRadius: 8, cursor: "pointer" }}>
        Search
      </button>
    </form>
  );
}
