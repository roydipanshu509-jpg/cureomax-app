"use client";
import { useState } from "react";
import TopBar from "@/components/layout/TopBar";
import { Search, Filter, Phone, MessageSquare } from "lucide-react";
import Link from "next/link";

const MOCK_PATIENTS = [
  { id: "1", name: "Rohan Sharma", phone: "9876543210", age: 34, gender: "Male", complaint: "Lower back pain", painScore: 5, lastVisit: "Today", sessions: 3, status: "active", city: "Noida" },
  { id: "2", name: "Priya Mehta", phone: "9871234560", age: 45, gender: "Female", complaint: "Knee pain post-surgery", painScore: 3, lastVisit: "Yesterday", sessions: 6, status: "active", city: "Delhi" },
  { id: "3", name: "Arjun Singh", phone: "9988776655", age: 28, gender: "Male", complaint: "Shoulder impingement", painScore: 7, lastVisit: "2 days ago", sessions: 1, status: "risk", city: "Gurugram" },
  { id: "4", name: "Sunita Verma", phone: "9112233445", age: 52, gender: "Female", complaint: "Cervical spondylosis", painScore: 4, lastVisit: "3 days ago", sessions: 4, status: "active", city: "Noida" },
  { id: "5", name: "Vikram Das", phone: "9765432109", age: 22, gender: "Male", complaint: "Sports injury - ankle", painScore: 6, lastVisit: "5 days ago", sessions: 2, status: "risk", city: "Delhi" },
  { id: "6", name: "Kavita Nair", phone: "9654321098", age: 38, gender: "Female", complaint: "PCOS, back pain", painScore: 4, lastVisit: "1 week ago", sessions: 5, status: "active", city: "Noida" },
  { id: "7", name: "Rajesh Kumar", phone: "9543210987", age: 61, gender: "Male", complaint: "Osteoarthritis - both knees", painScore: 8, lastVisit: "2 weeks ago", sessions: 0, status: "inactive", city: "Faridabad" },
];

export default function PatientsPage() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  const filtered = MOCK_PATIENTS.filter(p => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.phone.includes(search) || p.complaint.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === "all" || p.status === filter;
    return matchSearch && matchFilter;
  });

  return (
    <div>
      <TopBar title="Patients" subtitle={`${MOCK_PATIENTS.length} total patients`} action={{ label: "Add Patient", href: "/patients/new" }} />

      <div style={{ padding: "1.75rem 2rem" }}>
        {/* Search + Filter */}
        <div style={{ display: "flex", gap: "0.875rem", marginBottom: "1.5rem" }}>
          <div style={{ position: "relative", flex: 1 }}>
            <Search size={15} style={{ position: "absolute", left: "0.875rem", top: "50%", transform: "translateY(-50%)", color: "var(--muted)" }} />
            <input className="input" placeholder="Search patients by name, phone, complaint…"
              value={search} onChange={e => setSearch(e.target.value)}
              style={{ paddingLeft: "2.5rem" }} />
          </div>
          <select className="input" style={{ width: 160 }} value={filter} onChange={e => setFilter(e.target.value)}>
            <option value="all">All patients</option>
            <option value="active">Active</option>
            <option value="risk">At risk</option>
            <option value="inactive">Inactive</option>
          </select>
        </div>

        {/* Table */}
        <div className="card">
          <table className="table">
            <thead><tr>
              <th>Patient</th><th>Contact</th><th>Chief Complaint</th>
              <th>Pain Score</th><th>Sessions</th><th>Last Visit</th>
              <th>Status</th><th></th>
            </tr></thead>
            <tbody>
              {filtered.map(p => (
                <tr key={p.id}>
                  <td>
                    <div style={{ display: "flex", alignItems: "center", gap: "0.625rem" }}>
                      <div style={{ width: 34, height: 34, borderRadius: "50%", background: "rgba(200,164,93,0.12)",
                        display: "flex", alignItems: "center", justifyContent: "center",
                        fontSize: "0.75rem", fontWeight: 700, color: "#C8A45D", flexShrink: 0 }}>
                        {p.name.split(" ").map(n => n[0]).join("")}
                      </div>
                      <div>
                        <p style={{ fontWeight: 500, color: "#FAFAF8", fontSize: "0.875rem" }}>{p.name}</p>
                        <p style={{ fontSize: "0.75rem", color: "var(--muted)" }}>{p.age}y · {p.gender} · {p.city}</p>
                      </div>
                    </div>
                  </td>
                  <td>
                    <div style={{ display: "flex", gap: "0.4rem" }}>
                      <a href={`tel:${p.phone}`} className="btn btn-ghost" style={{ padding: "0.3rem" }}><Phone size={13} /></a>
                      <a href={`https://wa.me/91${p.phone}`} target="_blank" className="btn btn-ghost" style={{ padding: "0.3rem" }}><MessageSquare size={13} /></a>
                    </div>
                  </td>
                  <td style={{ color: "var(--muted)", fontSize: "0.82rem", maxWidth: 200 }}>{p.complaint}</td>
                  <td>
                    <span className={`badge ${p.painScore <= 3 ? "badge-green" : p.painScore <= 6 ? "badge-gold" : "badge-red"}`}>
                      {p.painScore}/10
                    </span>
                  </td>
                  <td style={{ color: "var(--muted)", fontSize: "0.82rem" }}>{p.sessions} done</td>
                  <td style={{ color: "var(--muted)", fontSize: "0.82rem" }}>{p.lastVisit}</td>
                  <td>
                    <span className={`badge ${p.status === "risk" ? "badge-red" : p.status === "active" ? "badge-green" : "badge-gray"}`}>
                      {p.status === "risk" ? "⚠ At risk" : p.status === "active" ? "Active" : "Inactive"}
                    </span>
                  </td>
                  <td>
                    <Link href={`/patients/${p.id}`} className="btn btn-ghost" style={{ fontSize: "0.78rem" }}>View →</Link>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan={8} style={{ textAlign: "center", padding: "3rem", color: "var(--muted)" }}>No patients found</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
