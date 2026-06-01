"use client";
import { Bell, Plus } from "lucide-react";
import Link from "next/link";

interface TopBarProps {
  title: string;
  subtitle?: string;
  action?: { label: string; href: string };
}

export default function TopBar({ title, subtitle, action }: TopBarProps) {
  return (
    <div style={{
      display: "flex", alignItems: "center", justifyContent: "space-between",
      padding: "1.25rem 2rem", borderBottom: "1px solid rgba(255,255,255,0.05)",
      background: "rgba(8,15,24,0.8)", backdropFilter: "blur(8px)",
      position: "sticky", top: 0, zIndex: 40,
    }}>
      <div>
        <h1 style={{ fontFamily: "var(--font-playfair, serif)", fontSize: "1.25rem", fontWeight: 600, color: "#FAFAF8" }}>{title}</h1>
        {subtitle && <p style={{ fontSize: "0.8rem", color: "var(--muted)", marginTop: "0.15rem" }}>{subtitle}</p>}
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
        {action && (
          <Link href={action.href} className="btn btn-primary" style={{ fontSize: "0.82rem" }}>
            <Plus size={14} /> {action.label}
          </Link>
        )}
        <button className="btn btn-ghost" style={{ padding: "0.5rem" }}>
          <Bell size={18} />
        </button>
      </div>
    </div>
  );
}
