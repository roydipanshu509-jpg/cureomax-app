import TopBar from "@/components/layout/TopBar";
import { TrendingUp, Users, Calendar, MessageSquare, CreditCard, AlertTriangle } from "lucide-react";
import Link from "next/link";

const stats = [
  { label: "Today's Patients", value: "14", trend: "↑ 3 vs yesterday", color: "#C8A45D", icon: Users },
  { label: "Follow-ups Due", value: "8", trend: "3 urgent", color: "#9E3B32", icon: MessageSquare },
  { label: "Appointments Today", value: "11", trend: "2 unconfirmed", color: "#0A7075", icon: Calendar },
  { label: "Monthly Revenue", value: "₹1.8L", trend: "↑ 12% vs last month", color: "#A8B8A1", icon: CreditCard },
];

const recentPatients = [
  { name: "Rohan Sharma", complaint: "Lower back pain", lastVisit: "Today", painScore: 5, status: "active" },
  { name: "Priya Mehta", complaint: "Knee pain post-surgery", lastVisit: "Yesterday", painScore: 3, status: "active" },
  { name: "Arjun Singh", complaint: "Shoulder impingement", lastVisit: "2 days ago", painScore: 7, status: "risk" },
  { name: "Sunita Verma", complaint: "Cervical spondylosis", lastVisit: "3 days ago", painScore: 4, status: "active" },
  { name: "Vikram Das", complaint: "Sports injury - ankle", lastVisit: "5 days ago", painScore: 6, status: "risk" },
];

const followUpsDue = [
  { patient: "Rohan Sharma", type: "Pain check-in", due: "Today, 6 PM", channel: "WhatsApp" },
  { patient: "Arjun Singh", type: "Session reminder", due: "Today, 5 PM", channel: "WhatsApp" },
  { patient: "Kavita Nair", type: "Revisit prompt", due: "Today, 7 PM", channel: "WhatsApp" },
];

export default function DashboardPage() {
  return (
    <div>
      <TopBar title="Dashboard" subtitle="Tuesday, 3 June 2025" action={{ label: "Add Patient", href: "/patients/new" }} />

      <div style={{ padding: "1.75rem 2rem" }}>

        {/* Stats */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "1rem", marginBottom: "1.75rem" }}>
          {stats.map(s => (
            <div key={s.label} className="stat-card">
              <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: "0.875rem" }}>
                <p className="stat-label">{s.label}</p>
                <div style={{ width: 34, height: 34, borderRadius: 8, background: `${s.color}18`,
                  display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <s.icon size={16} color={s.color} />
                </div>
              </div>
              <p className="stat-value" style={{ color: s.color }}>{s.value}</p>
              <p className="stat-trend">{s.trend}</p>
            </div>
          ))}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 360px", gap: "1.25rem" }}>

          {/* Recent Patients */}
          <div className="card">
            <div style={{ padding: "1.25rem 1.5rem", borderBottom: "1px solid rgba(255,255,255,0.05)",
              display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <h2 style={{ fontSize: "0.9rem", fontWeight: 600, color: "#FAFAF8" }}>Recent Patients</h2>
              <Link href="/patients" style={{ fontSize: "0.78rem", color: "var(--gold)", textDecoration: "none" }}>View all →</Link>
            </div>
            <table className="table">
              <thead><tr>
                <th>Patient</th><th>Chief Complaint</th>
                <th>Last Visit</th><th>Pain</th><th>Status</th>
              </tr></thead>
              <tbody>
                {recentPatients.map(p => (
                  <tr key={p.name} style={{ cursor: "pointer" }}>
                    <td>
                      <div style={{ display: "flex", alignItems: "center", gap: "0.625rem" }}>
                        <div style={{ width: 30, height: 30, borderRadius: "50%", background: "rgba(200,164,93,0.12)",
                          display: "flex", alignItems: "center", justifyContent: "center",
                          fontSize: "0.72rem", fontWeight: 700, color: "#C8A45D", flexShrink: 0 }}>
                          {p.name.split(" ").map(n => n[0]).join("")}
                        </div>
                        <span style={{ fontWeight: 500, color: "#FAFAF8" }}>{p.name}</span>
                      </div>
                    </td>
                    <td style={{ color: "var(--muted)", fontSize: "0.82rem" }}>{p.complaint}</td>
                    <td style={{ color: "var(--muted)", fontSize: "0.82rem" }}>{p.lastVisit}</td>
                    <td>
                      <span className={`badge ${p.painScore <= 3 ? "badge-green" : p.painScore <= 6 ? "badge-gold" : "badge-red"}`}>
                        {p.painScore}/10
                      </span>
                    </td>
                    <td>
                      <span className={`badge ${p.status === "risk" ? "badge-red" : "badge-green"}`}>
                        {p.status === "risk" ? "⚠ At risk" : "Active"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Follow-ups due */}
          <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
            <div className="card">
              <div style={{ padding: "1.25rem 1.5rem", borderBottom: "1px solid rgba(255,255,255,0.05)",
                display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <h2 style={{ fontSize: "0.9rem", fontWeight: 600, color: "#FAFAF8" }}>Follow-ups Due Today</h2>
                <Link href="/follow-ups" style={{ fontSize: "0.78rem", color: "var(--gold)", textDecoration: "none" }}>See all →</Link>
              </div>
              <div style={{ padding: "0.5rem" }}>
                {followUpsDue.map((f, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: "0.75rem",
                    padding: "0.875rem 0.75rem", borderBottom: i < followUpsDue.length - 1 ? "1px solid rgba(255,255,255,0.04)" : "none" }}>
                    <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#0A7075", marginTop: 5, flexShrink: 0 }} />
                    <div style={{ flex: 1 }}>
                      <p style={{ fontSize: "0.85rem", fontWeight: 500, color: "#FAFAF8", marginBottom: "0.15rem" }}>{f.patient}</p>
                      <p style={{ fontSize: "0.75rem", color: "var(--muted)" }}>{f.type} · {f.due}</p>
                    </div>
                    <button className="btn btn-teal" style={{ fontSize: "0.72rem", padding: "0.3rem 0.65rem" }}>Send</button>
                  </div>
                ))}
              </div>
            </div>

            {/* AI note pending */}
            <div className="card" style={{ padding: "1.25rem 1.5rem" }}>
              <div style={{ display: "flex", gap: "0.5rem", alignItems: "center", marginBottom: "0.875rem" }}>
                <AlertTriangle size={14} color="#C8A45D" />
                <p style={{ fontSize: "0.8rem", fontWeight: 600, color: "#C8A45D" }}>3 AI Notes Pending Approval</p>
              </div>
              <p style={{ fontSize: "0.8rem", color: "var(--muted)", lineHeight: 1.6, marginBottom: "1rem" }}>
                AI-generated visit notes require your review and approval before they are saved.
              </p>
              <Link href="/notes" className="btn btn-primary" style={{ width: "100%", justifyContent: "center", fontSize: "0.82rem" }}>
                Review Notes
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
