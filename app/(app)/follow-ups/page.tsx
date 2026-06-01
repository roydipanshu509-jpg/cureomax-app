"use client";
import { useState } from "react";
import TopBar from "@/components/layout/TopBar";
import { Send, CheckCircle, Clock, AlertTriangle } from "lucide-react";
import toast from "react-hot-toast";

const FOLLOW_UPS = [
  { id: "1", patient: "Rohan Sharma", phone: "9876543210", type: "pain_checkin", message: "Hi Rohan, how is your back today? Please reply with your pain score (1–10).", due: "Today, 6:00 PM", status: "pending", urgency: "high" },
  { id: "2", patient: "Arjun Singh", phone: "9988776655", type: "session_reminder", message: "Hi Arjun, your next physio session is tomorrow at 11 AM. Reply YES to confirm or call us to reschedule.", due: "Today, 5:00 PM", status: "pending", urgency: "high" },
  { id: "3", patient: "Kavita Nair", phone: "9654321098", type: "revisit_prompt", message: "Hi Kavita, it's been 2 weeks since your last visit. How are you feeling? Shall we book a follow-up slot?", due: "Today, 7:00 PM", status: "pending", urgency: "medium" },
  { id: "4", patient: "Priya Mehta", phone: "9871234560", type: "pain_checkin", message: "Hi Priya, checking in on your knee. What's your pain score today (1–10)?", due: "Tomorrow, 9:00 AM", status: "pending", urgency: "medium" },
  { id: "5", patient: "Sunita Verma", phone: "9112233445", type: "medicine_reminder", message: "Hi Sunita, reminder to take your evening medication. Let us know if you have any concerns.", due: "Today, 8:00 PM", status: "sent", urgency: "low" },
];

const TYPE_LABELS: Record<string, string> = {
  pain_checkin: "Pain Check-in",
  session_reminder: "Session Reminder",
  revisit_prompt: "Revisit Prompt",
  medicine_reminder: "Medicine Reminder",
};

export default function FollowUpsPage() {
  const [sent, setSent] = useState<string[]>([]);
  const [filter, setFilter] = useState("pending");

  const handleSend = (id: string, patient: string) => {
    setSent(prev => [...prev, id]);
    toast.success(`Follow-up sent to ${patient} via WhatsApp`);
  };

  const handleSendAll = () => {
    const pending = FOLLOW_UPS.filter(f => f.status === "pending" && !sent.includes(f.id));
    pending.forEach(f => setSent(prev => [...prev, f.id]));
    toast.success(`${pending.length} follow-ups queued for WhatsApp delivery`);
  };

  const filtered = FOLLOW_UPS.filter(f =>
    filter === "all" ? true : filter === "sent" ? (f.status === "sent" || sent.includes(f.id)) : (f.status === "pending" && !sent.includes(f.id))
  );

  const pendingCount = FOLLOW_UPS.filter(f => f.status === "pending" && !sent.includes(f.id)).length;

  return (
    <div>
      <TopBar title="Follow-up Queue" subtitle={`${pendingCount} pending today`} />

      <div style={{ padding: "1.75rem 2rem" }}>

        {/* Stats strip */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1rem", marginBottom: "1.5rem" }}>
          {[
            { label: "Pending Today", value: `${pendingCount}`, icon: Clock, color: "#C8A45D" },
            { label: "Sent Today", value: `${sent.length}`, icon: CheckCircle, color: "#0A7075" },
            { label: "Overdue", value: "0", icon: AlertTriangle, color: "#9E3B32" },
          ].map(s => (
            <div key={s.label} className="stat-card" style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
              <div style={{ width: 40, height: 40, borderRadius: 8, background: `${s.color}18`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <s.icon size={18} color={s.color} />
              </div>
              <div>
                <p className="stat-label">{s.label}</p>
                <p style={{ fontSize: "1.5rem", fontWeight: 600, color: s.color }}>{s.value}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Controls */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1.25rem" }}>
          <div style={{ display: "flex", gap: "0.5rem" }}>
            {["pending", "sent", "all"].map(f => (
              <button key={f} onClick={() => setFilter(f)}
                className={filter === f ? "btn btn-primary" : "btn btn-secondary"}
                style={{ fontSize: "0.8rem", padding: "0.4rem 0.875rem", textTransform: "capitalize" }}>
                {f}
              </button>
            ))}
          </div>
          {pendingCount > 0 && (
            <button onClick={handleSendAll} className="btn btn-teal">
              <Send size={14} /> Send All Pending ({pendingCount})
            </button>
          )}
        </div>

        {/* Follow-up list */}
        <div style={{ display: "flex", flexDirection: "column", gap: "0.875rem" }}>
          {filtered.map(f => {
            const isSent = f.status === "sent" || sent.includes(f.id);
            return (
              <div key={f.id} className="card" style={{ padding: "1.25rem 1.5rem", opacity: isSent ? 0.6 : 1 }}>
                <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "1rem" }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "0.625rem", marginBottom: "0.4rem" }}>
                      <p style={{ fontWeight: 600, color: "#FAFAF8", fontSize: "0.9rem" }}>{f.patient}</p>
                      <span className={`badge ${f.urgency === "high" ? "badge-red" : f.urgency === "medium" ? "badge-gold" : "badge-gray"}`}>
                        {TYPE_LABELS[f.type]}
                      </span>
                      <span style={{ fontSize: "0.75rem", color: "var(--muted)" }}>· {f.due}</span>
                    </div>
                    <p style={{ fontSize: "0.85rem", color: "rgba(250,250,248,0.6)", lineHeight: 1.6, background: "rgba(255,255,255,0.03)", padding: "0.625rem 0.875rem", borderRadius: 6, borderLeft: "2px solid rgba(10,112,117,0.4)" }}>
                      {f.message}
                    </p>
                  </div>
                  <div style={{ display: "flex", gap: "0.5rem", flexShrink: 0 }}>
                    {isSent ? (
                      <span className="badge badge-green"><CheckCircle size={11} /> Sent</span>
                    ) : (
                      <button onClick={() => handleSend(f.id, f.patient)} className="btn btn-teal" style={{ fontSize: "0.82rem" }}>
                        <Send size={13} /> Send
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
          {filtered.length === 0 && (
            <div className="card" style={{ padding: "3rem", textAlign: "center", color: "var(--muted)" }}>
              No follow-ups in this category.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
