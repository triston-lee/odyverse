"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "主页" },
  { href: "/chat/chat1", label: "会话" },
  { href: "/workspace/proj1", label: "工作台" },
  { href: "/explore", label: "图谱探索" },
  { href: "/admin", label: "管理后台" },
];

export function Navbar() {
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href.split("/").slice(0, 2).join("/"));
  };

  return (
    <nav className="navbar">
      <Link href="/" className="navbar-logo">Odyverse Academic</Link>
      <ul className="navbar-nav">
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className={isActive(link.href) ? "active" : ""}>
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
