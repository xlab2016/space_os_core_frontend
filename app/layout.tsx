import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SpaceOS - Consciousness Engine Interface",
  description: "Frontend interface for SpaceOS Core consciousness processing engine",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
