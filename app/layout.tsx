import type { Metadata } from "next";
import "./globals.css";
import { Toaster } from "react-hot-toast";

export const metadata: Metadata = {
  title: "Gowtham A | Full Stack Developer",
  description:
    "Portfolio of Gowtham A — Full Stack Developer, Python Backend Developer, and React Developer. Building scalable web apps, backend systems, and AI-integrated solutions.",
  keywords: [
    "Gowtham A",
    "Full Stack Developer",
    "Python Developer",
    "React Developer",
    "Data Engineering",
    "Portfolio",
    "Next.js",
    "Django",
    "ML",
  ],
  authors: [{ name: "Gowtham A" }],
  creator: "Gowtham A",
  openGraph: {
    type: "website",
    locale: "en_IN",
    title: "Gowtham A | Full Stack Developer",
    description:
      "Portfolio of Gowtham A — Full Stack Developer passionate about scalable web apps, backend systems, and AI-integrated solutions.",
    siteName: "Gowtham A Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Gowtham A | Full Stack Developer",
    description:
      "Portfolio of Gowtham A — Full Stack Developer passionate about scalable web apps and AI-integrated solutions.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;1,9..40,300&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
      </head>
      <body className="bg-[#080C14] text-white font-body antialiased overflow-x-hidden">
        <Toaster
          position="bottom-right"
          toastOptions={{
            style: {
              background: "#111827",
              color: "#F8FAFC",
              border: "1px solid rgba(0,212,255,0.2)",
              fontFamily: "DM Sans, sans-serif",
            },
          }}
        />
        {children}
      </body>
    </html>
  );
}
