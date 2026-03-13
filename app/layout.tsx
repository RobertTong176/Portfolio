import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Huy | Frontend Developer",
  description:
    "I build fast, modern and responsive websites using React and Next.js.",
  keywords: [
    "frontend developer",
    "React",
    "Next.js",
    "TypeScript",
    "portfolio",
    "web developer",
  ],
  openGraph: {
    title: "Huy | Frontend Developer",
    description:
      "I build fast, modern and responsive websites using React and Next.js.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
