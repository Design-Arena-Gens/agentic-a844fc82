import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Penetration Testing Overview (Educational)",
  description:
    "High-level educational overview of penetration testing methodology, tools, and remediation.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
