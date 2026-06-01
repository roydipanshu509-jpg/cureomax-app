"use client";
import TopBar from "@/components/layout/TopBar";
export default function BillingPage() {
  return (
    <div>
      <TopBar title="Billing" />
      <div style={{ padding: "1.75rem 2rem" }}>
        <div className="card" style={{ padding: "4rem", textAlign: "center" }}>
          <p style={{ fontSize: "1.1rem", color: "var(--white)", marginBottom: "0.5rem" }}>Billing Dashboard</p>
          <p style={{ color: "var(--muted)", fontSize: "0.875rem" }}>Revenue tracking, invoices, and outstanding payments.</p>
        </div>
      </div>
    </div>
  );
}
