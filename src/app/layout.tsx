import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MCP Servers Directory — Discover Model Context Protocol Servers",
  description: "The definitive directory for discovering, evaluating, and integrating Model Context Protocol (MCP) servers for your AI agent stack.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className="min-h-screen bg-[#0D1117] noise-bg dot-grid antialiased">
        {children}
      </body>
    </html>
  );
}
