"use client";
import TopBar from "@/components/layout/TopBar";
export default function AnalyticsPage() {
  return (
    <div>
      <TopBar title="Analytics" />
      <div style={{ padding: "1.75rem 2rem" }}>
        <div className="card" style={{ padding: "4rem", textAlign: "center" }}>
          <p style={{ fontSize: "1.1rem", color: "var(--white)", marginBottom: "0.5rem" }}>Clinic Analytics</p>
          <p style={{ color: "var(--muted)", fontSize: "0.875rem" }}>Conversion rates, follow-up completion, revenue trends.</p>
        </div>
      </div>
    </div>
  );
}
