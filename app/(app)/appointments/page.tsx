"use client";
import TopBar from "@/components/layout/TopBar";
export default function AppointmentsPage() {
  return (
    <div>
      <TopBar title="Appointments" action={{ label: "Book Appointment", href: "#" }} />
      <div style={{ padding: "1.75rem 2rem" }}>
        <div className="card" style={{ padding: "4rem", textAlign: "center" }}>
          <p style={{ fontSize: "1.1rem", color: "var(--white)", marginBottom: "0.5rem" }}>Appointment Calendar</p>
          <p style={{ color: "var(--muted)", fontSize: "0.875rem" }}>Calendar view connecting to Supabase appointments table.</p>
        </div>
      </div>
    </div>
  );
}
