import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Aryan Bharat Kumar | AI & ML Engineer",
  description:
    "Portfolio of Aryan Bharat Kumar — AI & ML-focused Computer Science Engineer specializing in Deep Learning, NLP, Computer Vision, and building intelligent solutions.",
  keywords: [
    "Aryan Bharat Kumar",
    "AI Engineer",
    "Machine Learning",
    "Deep Learning",
    "NLP",
    "Computer Vision",
    "Portfolio",
    "Software Engineer",
  ],
  openGraph: {
    title: "Aryan Bharat Kumar | AI & ML Engineer",
    description:
      "AI & ML Engineer crafting intelligent solutions with Deep Learning, NLP, and Computer Vision.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="noise">{children}</body>
    </html>
  );
}
