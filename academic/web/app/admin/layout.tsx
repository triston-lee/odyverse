"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Navbar } from "@/components/Navbar";

const navGroups = [
  {
    label: "数据源",
    items: [{ href: "/admin/sources", label: "订阅源" }],
  },
  {
    label: "论文",
    items: [{ href: "/admin/papers", label: "论文列表" }],
  },
  {
    label: "图谱",
    items: [
      { href: "/admin/tags", label: "标签" },
      { href: "/admin/tag-relations", label: "标签关系" },
      { href: "/admin/fields", label: "领域" },
      { href: "/admin/field-relations", label: "领域关系" },
    ],
  },
  {
    label: "订阅",
    items: [{ href: "/admin/subscriptions", label: "订阅管理" }],
  },
];

export default function AdminLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  return (
    <>
      <Navbar />
      <div className="panel-layout">
        <div className="panel-sidebar">
          <ul className="admin-nav">
            {navGroups.map((group) => (
              <li key={group.label}>
                <div className="admin-nav-group">{group.label}</div>
                {group.items.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={pathname === item.href ? "active" : ""}
                  >
                    {item.label}
                  </Link>
                ))}
              </li>
            ))}
          </ul>
        </div>
        <div className="panel-main" style={{ padding: 24 }}>
          {children}
        </div>
      </div>
    </>
  );
}
