import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CV Match AI",
  description:
    "Tailor your CV to any job vacancy — truthfully, with an ATS score and gap analysis.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen font-sans antialiased">{children}</body>
    </html>
  );
}
