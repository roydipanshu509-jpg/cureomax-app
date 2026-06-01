export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ minHeight: "100vh", background: "#080F18", display: "flex", alignItems: "center", justifyContent: "center", padding: "1.5rem",
      backgroundImage: "radial-gradient(ellipse at 20% 60%, rgba(10,112,117,0.1) 0%, transparent 50%), radial-gradient(ellipse at 80% 20%, rgba(200,164,93,0.06) 0%, transparent 50%)" }}>
      {children}
    </div>
  );
}
