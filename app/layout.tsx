import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Chart Type Advisor - AI-Powered Visualization Recommendations",
  description: "Upload a graph image and CSV dataset to get intelligent chart type detection and code examples in R and Python",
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
