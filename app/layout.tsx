import type { Metadata } from "next";
import "./globals.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/playfair-display/400.css";
import "@fontsource/playfair-display/600.css";
import { Toaster } from "react-hot-toast";

export const metadata: Metadata = {
  title: { default: "Cureomax Clinic OS", template: "%s — Cureomax" },
  description: "AI-powered clinic operating system for Indian specialty clinics.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ fontFamily: "'Inter', system-ui, sans-serif" }}>
        {children}
        <Toaster position="top-right" toastOptions={{
          duration: 3500,
          style: { background: "#112236", color: "#FAFAF8", border: "1px solid rgba(200,164,93,0.2)" },
        }} />
      </body>
    </html>
  );
}
