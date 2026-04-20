import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Antigravity | The Future of AI-Agentic Coding",
  description: "Experience the next generation of AI-powered development. Antigravity is a high-performance agentic coding assistant designed for elite developers.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body style={{ margin: 0, padding: 0 }}>
        <div className="mesh-gradient" />
        {children}
      </body>
    </html>
  );
}
