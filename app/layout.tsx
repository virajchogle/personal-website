import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Viraj Chogle - Software Engineer & Full-Stack Developer",
  description: "Full-stack developer with 4+ years of experience building financial and business applications. Specializing in distributed systems, system design, and full-stack modernization. Currently pursuing MSCS at Stony Brook University.",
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

