import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI Resume Optimizer",
  description:
    "Analyze your resume against a specific job description and create a stronger, job-focused resume.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html 
    lang="en"
    data-scroll-behavior="smooth"
    >
      <body>{children}</body>
    </html>
  );
}