import type { Metadata } from "next";
import { Toaster } from "react-hot-toast";
import { Navbar } from "../components/Navbar";
import "./globals.css";

export const metadata: Metadata = {
  title: "CoachFeed — Realtime Coaching Updates",
  description: "Live coaching updates and insights delivered in real-time",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className="bg-ink-900 text-ink-50 font-body antialiased min-h-screen">
        <Navbar />
        <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
          {children}
        </main>
        <Toaster
          position="bottom-right"
          toastOptions={{
            style: {
              background: "#1A1A24",
              color: "#F5F5F7",
              border: "1px solid #2A2A36",
              borderRadius: "12px",
              fontFamily: "var(--font-body)",
              fontSize: "14px",
            },
            success: {
              iconTheme: { primary: "#00D9A6", secondary: "#1A1A24" },
            },
            error: {
              iconTheme: { primary: "#FF4D1C", secondary: "#1A1A24" },
            },
          }}
        />
      </body>
    </html>
  );
}
