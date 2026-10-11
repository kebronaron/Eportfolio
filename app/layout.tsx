import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://eportfolio-iota-flax.vercel.app"),

  title: {
    default: "Kebron Manyazwal | Software Engineering Portfolio",
    template: "%s | Kebron Manyazwal",
  },

  description:
    "Kebron Manyazwal is a Software Engineering student focused on cloud engineering, backend systems, healthcare technology, software testing, and reliable scalable applications.",

  keywords: [
    "Kebron Manyazwal",
    "Kebron Manyazwal portfolio",
    "Software Engineer",
    "Software Engineering Student",
    "Cloud Engineer",
    "Backend Developer",
    "AWS",
    "Healthcare Technology",
    "Software Testing",
    "QA",
    "React",
    "Next.js",
    "TypeScript",
    "Python",
  ],

  authors: [{ name: "Kebron Manyazwal" }],
  creator: "Kebron Manyazwal",

  verification: {
    google: "UO-PUCHKl0RLyNrLOJvr-AL02AQNEU7uook90J1ioq0",
  },

  alternates: {
    canonical: "/",
  },

  openGraph: {
    title: "Kebron Manyazwal | Software Engineering Portfolio",
    description:
      "Software Engineering portfolio focused on cloud, backend systems, healthcare technology, reliability, and scalable applications.",
    url: "https://eportfolio-iota-flax.vercel.app",
    siteName: "Kebron Manyazwal Portfolio",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Kebron Manyazwal | Software Engineering Portfolio",
    description:
      "Software Engineering portfolio focused on cloud, backend systems, healthcare technology, and reliable systems.",
  },

  robots: {
    index: true,
    follow: true,
  },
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