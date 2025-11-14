import type { Metadata } from "next";
import "./globals.css";
import StructuredData from "@/components/StructuredData";

export const metadata: Metadata = {
  title: "Viraj Chogle - Software Engineer & Full-Stack Developer",
  description: "Full-stack developer with 4+ years of experience building financial and business applications. Specializing in distributed systems, system design, and full-stack modernization. Currently pursuing MSCS at Stony Brook University.",
  keywords: [
    "Viraj Chogle",
    "Software Engineer",
    "Full-Stack Developer",
    "Distributed Systems",
    "System Design",
    "TypeScript",
    "JavaScript",
    "C#",
    ".NET Core",
    "React",
    "Node.js",
    "AWS",
    "Azure",
    "PostgreSQL",
    "MongoDB",
    "Paxos",
    "Raft",
    "Stony Brook University",
    "MSCS"
  ],
  authors: [{ name: "Viraj Chogle" }],
  creator: "Viraj Chogle",
  publisher: "Viraj Chogle",
  icons: {
    icon: '/icon.svg',
    shortcut: '/icon.svg',
    apple: '/icon.svg',
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://virajchogle.com",
    title: "Viraj Chogle - Software Engineer & Full-Stack Developer",
    description: "Full-stack developer with 4+ years of experience building financial and business applications. Specializing in distributed systems, system design, and full-stack modernization.",
    siteName: "Viraj Chogle",
  },
  twitter: {
    card: "summary_large_image",
    title: "Viraj Chogle - Software Engineer & Full-Stack Developer",
    description: "Full-stack developer with 4+ years of experience building financial and business applications.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    // Add verification codes here if needed
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <StructuredData />
        {children}
      </body>
    </html>
  );
}

