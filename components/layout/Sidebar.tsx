"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { LayoutDashboard, Users, Calendar, MessageSquare, FileText, CreditCard, BarChart3, Settings, LogOut } from "lucide-react";

const nav = [
  { href: "/dashboard",     icon: LayoutDashboard, label: "Dashboard" },
  { href: "/patients",      icon: Users,            label: "Patients" },
  { href: "/appointments",  icon: Calendar,         label: "Appointments" },
  { href: "/follow-ups",    icon: MessageSquare,    label: "Follow-ups" },
  { href: "/notes",         icon: FileText,          label: "Visit Notes" },
  { href: "/billing",       icon: CreditCard,        label: "Billing" },
  { href: "/analytics",     icon: BarChart3,         label: "Analytics" },
  { href: "/settings",      icon: Settings,          label: "Settings" },
];

export default function Sidebar({ clinicName }: { clinicName?: string }) {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = async () => {
    try {
      const { createClient } = await import("@/lib/supabase");
      const supabase = createClient();
      if (supabase) await supabase.auth.signOut();
    } catch {}
    router.push("/login");
  };

  return (
    <aside style={{ width: 220, flexShrink: 0, background: "#090F1A", borderRight: "1px solid rgba(200,164,93,0.1)", display: "flex", flexDirection: "column", height: "100vh", position: "sticky", top: 0 }}>
      <div style={{ padding: "1.25rem 1.25rem 1rem", borderBottom: "1px solid rgba(200,164,93,0.08)" }}>
        <Link href="/dashboard" style={{ display: "flex", alignItems: "center", gap: "0.5rem", textDecoration: "none" }}>
          <svg width="26" height="26" viewBox="0 0 40 40" fill="none">
            <circle cx="20" cy="20" r="17.5" stroke="#C8A45D" strokeWidth="1.5" />
            <path d="M4 20 H9.5 L12.5 26 L16.5 12.5 L19 20 L21 16.5 L23.5 20 H36" stroke="#C8A45D" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.1rem", fontWeight: 600, color: "#FAFAF8" }}>Cureomax</span>
        </Link>
        {clinicName && <p style={{ fontSize: "0.72rem", color: "var(--muted)", marginTop: "0.25rem", paddingLeft: "0.25rem", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{clinicName}</p>}
      </div>

      <nav style={{ flex: 1, padding: "0.75rem 0", overflowY: "auto" }}>
        {nav.map(({ href, icon: Icon, label }) => {
          const active = pathname === href || (href !== "/dashboard" && pathname.startsWith(href));
          return (
            <Link key={href} href={href} className={`nav-item ${active ? "nav-active" : ""}`}>
              <Icon size={16} /><span>{label}</span>
            </Link>
          );
        })}
      </nav>

      <div style={{ borderTop: "1px solid rgba(200,164,93,0.08)", padding: "0.75rem 0" }}>
        <button onClick={handleLogout} className="nav-item" style={{ width: "100%", background: "none", border: "none" }}>
          <LogOut size={16} /><span>Sign out</span>
        </button>
      </div>
    </aside>
  );
}
