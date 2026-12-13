
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PythonFlow | Learn Python One Step at a Time",
  description:
    "Learn Python through short lessons, structured learning paths and interactive practice.",
  applicationName: "PythonFlow",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
