"use client";
import TopBar from "@/components/layout/TopBar";
export default function SettingsPage() {
  return (
    <div>
      <TopBar title="Settings" />
      <div style={{ padding: "1.75rem 2rem" }}>
        <div className="card" style={{ padding: "4rem", textAlign: "center" }}>
          <p style={{ fontSize: "1.1rem", color: "var(--white)", marginBottom: "0.5rem" }}>Clinic Settings</p>
          <p style={{ color: "var(--muted)", fontSize: "0.875rem" }}>Clinic profile, staff management, WhatsApp templates, billing config.</p>
        </div>
      </div>
    </div>
  );
}
