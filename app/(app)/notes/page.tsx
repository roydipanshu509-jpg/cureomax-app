"use client";
import { useState } from "react";
import TopBar from "@/components/layout/TopBar";
import { Sparkles, CheckCircle, Edit3, AlertTriangle, Shield } from "lucide-react";
import toast from "react-hot-toast";

const DRAFT_NOTES = [
  {
    id: "1", patient: "Rohan Sharma", date: "Today, 11:30 AM",
    subjective: "Patient presents with lower back pain for 5 days. Pain score 6/10. Worsens with sitting and forward bending. No radiation to legs. History of sedentary work.",
    objective: "Paraspinal muscle spasm at L3-L5. Reduced lumbar flexion to 50%. SLR negative bilaterally. Tenderness at L4-L5.",
    assessment: "Lumbar muscle strain with paraspinal spasm. No neurological involvement.",
    plan: "Physiotherapy 3x/week for 4 weeks. Heat therapy, TENS, deep tissue massage. Home exercise: cat-camel, knee-to-chest stretches. Review in 2 weeks.",
    status: "pending_approval",
  },
  {
    id: "2", patient: "Priya Mehta", date: "Today, 2:15 PM",
    subjective: "Post-op knee replacement follow-up visit. Pain score 3/10. Significant improvement from last visit (was 7/10). Able to walk without support.",
    objective: "Knee flexion improved to 85 degrees. Mild peri-articular swelling. Quad strength 3+/5. No signs of infection.",
    assessment: "Good recovery progress post TKR. Achieving functional milestones on schedule.",
    plan: "Continue strengthening protocol. Add stair training. Progress to 4-point walking frame for outdoor mobility. Review in 1 week.",
    status: "pending_approval",
  },
];

export default function NotesPage() {
  const [approved, setApproved] = useState<string[]>([]);
  const [editing, setEditing] = useState<string | null>(null);
  const [notes, setNotes] = useState(DRAFT_NOTES);
  const [inputText, setInputText] = useState("");
  const [generating, setGenerating] = useState(false);
  const [showGenerator, setShowGenerator] = useState(false);

  const handleApprove = (id: string, patient: string) => {
    setApproved(prev => [...prev, id]);
    toast.success(`Note for ${patient} approved and saved.`);
  };

  const handleGenerate = async () => {
    if (!inputText.trim()) { toast.error("Enter consultation notes first."); return; }
    setGenerating(true);
    // Simulate AI generation
    await new Promise(r => setTimeout(r, 2000));
    toast.success("AI draft generated. Review before approving.");
    setGenerating(false);
    setShowGenerator(false);
    setInputText("");
  };

  const pendingCount = notes.filter(n => !approved.includes(n.id)).length;

  return (
    <div>
      <TopBar title="Visit Notes" subtitle={`${pendingCount} pending doctor approval`} />

      <div style={{ padding: "1.75rem 2rem" }}>

        {/* Safety banner */}
        <div style={{ display: "flex", gap: "0.75rem", alignItems: "flex-start", padding: "0.875rem 1.25rem",
          background: "rgba(158,59,50,0.08)", border: "1px solid rgba(158,59,50,0.2)",
          borderRadius: 8, marginBottom: "1.5rem", borderLeft: "3px solid #9E3B32" }}>
          <Shield size={16} color="#C4706A" style={{ flexShrink: 0, marginTop: 2 }} />
          <div>
            <p style={{ fontSize: "0.82rem", fontWeight: 600, color: "#C4706A", marginBottom: "0.2rem" }}>Doctor approval required</p>
            <p style={{ fontSize: "0.78rem", color: "rgba(196,112,106,0.75)", lineHeight: 1.6 }}>
              All AI-generated content is a draft. Review every field carefully before approving. Nothing is saved or shared until you explicitly approve it.
            </p>
          </div>
        </div>

        {/* Generate new note */}
        <div className="card" style={{ padding: "1.25rem 1.5rem", marginBottom: "1.5rem" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: showGenerator ? "1rem" : 0 }}>
            <div style={{ display: "flex", alignItems: "center", gap: "0.625rem" }}>
              <Sparkles size={16} color="#C8A45D" />
              <h2 style={{ fontSize: "0.9rem", fontWeight: 600, color: "#FAFAF8" }}>Generate New AI Note Draft</h2>
            </div>
            <button onClick={() => setShowGenerator(!showGenerator)}
              className={showGenerator ? "btn btn-secondary" : "btn btn-primary"}
              style={{ fontSize: "0.82rem" }}>
              {showGenerator ? "Cancel" : "New Note"}
            </button>
          </div>

          {showGenerator && (
            <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: "1rem" }}>
              <label className="label">Enter consultation notes, voice transcript, or key points</label>
              <textarea className="input" rows={5} value={inputText}
                onChange={e => setInputText(e.target.value)} placeholder="Patient: Rohan Sharma. Chief complaint: Lower back pain for 5 days. On examination: Paraspinal muscle spasm L4-L5. Plan: Physio 3x/week..." style={{ resize: "vertical" }} />
              <div style={{ display: "flex", gap: "0.75rem", alignItems: "center", marginTop: "0.875rem" }}>
                <button onClick={handleGenerate} disabled={generating} className="btn btn-primary">
                  <Sparkles size={14} /> {generating ? "Generating draft…" : "Generate SOAP Note Draft"}
                </button>
                <p style={{ fontSize: "0.75rem", color: "var(--muted)" }}>AI generates a draft · Doctor reviews &amp; approves · Never saved automatically</p>
              </div>
            </div>
          )}
        </div>

        {/* Pending notes */}
        <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
          {notes.filter(n => !approved.includes(n.id)).map(note => (
            <div key={note.id} className="card">
              <div style={{ padding: "1rem 1.5rem", borderBottom: "1px solid rgba(255,255,255,0.05)",
                display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div>
                  <p style={{ fontWeight: 600, color: "#FAFAF8", fontSize: "0.9rem" }}>{note.patient}</p>
                  <p style={{ fontSize: "0.75rem", color: "var(--muted)" }}>{note.date} · AI Draft · Pending approval</p>
                </div>
                <span className="badge badge-gold"><Sparkles size={11} /> AI Draft</span>
              </div>

              <div style={{ padding: "1.25rem 1.5rem", display: "flex", flexDirection: "column", gap: "1rem" }}>
                {[
                  { key: "S", label: "Subjective", value: note.subjective },
                  { key: "O", label: "Objective", value: note.objective },
                  { key: "A", label: "Assessment", value: note.assessment },
                  { key: "P", label: "Plan", value: note.plan },
                ].map(s => (
                  <div key={s.key} style={{ display: "flex", gap: "1rem" }}>
                    <div style={{ width: 28, height: 28, borderRadius: 6, background: "rgba(200,164,93,0.12)",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontSize: "0.72rem", fontWeight: 700, color: "#C8A45D", flexShrink: 0, marginTop: 2 }}>
                      {s.key}
                    </div>
                    <div style={{ flex: 1 }}>
                      <p className="label" style={{ marginBottom: "0.3rem" }}>{s.label}</p>
                      {editing === `${note.id}-${s.key}` ? (
                        <textarea className="input" defaultValue={s.value} rows={3}
                          onBlur={e => { console.log(e.target.value); setEditing(null); }}
                          style={{ resize: "vertical" }} autoFocus />
                      ) : (
                        <p style={{ fontSize: "0.875rem", color: "rgba(250,250,248,0.75)", lineHeight: 1.7,
                          padding: "0.625rem 0.875rem", background: "rgba(255,255,255,0.03)", borderRadius: 6 }}
                          onClick={() => setEditing(`${note.id}-${s.key}`)}>
                          {s.value}
                          <button style={{ marginLeft: "0.5rem", background: "none", border: "none", cursor: "pointer", color: "var(--muted)" }}>
                            <Edit3 size={11} />
                          </button>
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div style={{ padding: "1rem 1.5rem", borderTop: "1px solid rgba(255,255,255,0.05)",
                display: "flex", gap: "0.75rem", alignItems: "center" }}>
                <button onClick={() => handleApprove(note.id, note.patient)} className="btn btn-teal">
                  <CheckCircle size={14} /> Approve &amp; Save Note
                </button>
                <button className="btn btn-secondary" style={{ fontSize: "0.82rem" }}>
                  <Edit3 size={13} /> Edit Fields
                </button>
                <button className="btn btn-danger" style={{ fontSize: "0.82rem" }}>Reject Draft</button>
                <p style={{ fontSize: "0.72rem", color: "var(--muted)", marginLeft: "auto" }}>
                  AI assists · Doctor decides
                </p>
              </div>
            </div>
          ))}

          {approved.length > 0 && (
            <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: "1.25rem" }}>
              <p style={{ fontSize: "0.8rem", color: "var(--muted)", marginBottom: "0.875rem", fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase" }}>Approved Today</p>
              {notes.filter(n => approved.includes(n.id)).map(note => (
                <div key={note.id} className="card-sm" style={{ padding: "0.875rem 1.25rem", marginBottom: "0.5rem",
                  display: "flex", alignItems: "center", gap: "0.75rem", opacity: 0.65 }}>
                  <CheckCircle size={15} color="#0A7075" />
                  <p style={{ fontSize: "0.85rem", color: "#FAFAF8", fontWeight: 500 }}>{note.patient}</p>
                  <p style={{ fontSize: "0.78rem", color: "var(--muted)" }}>{note.date}</p>
                  <span className="badge badge-green" style={{ marginLeft: "auto" }}>Approved</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
