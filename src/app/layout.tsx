import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: "#0A0A0C",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Kunal — C1 Java Backend Engineer @ TCS",
  description:
    "Portfolio of Kunal, C1 Java Backend Engineer at Tata Consultancy Services (TCS) specializing in scalable Java architectures, high-throughput REST APIs, and enterprise backend systems.",
  keywords: [
    "Java",
    "Spring Boot",
    "Microservices",
    "PostgreSQL",
    "Backend Engineer",
    "TCS",
    "Kunal",
    "REST APIs",
    "Docker",
    "System Design",
  ],
  authors: [{ name: "Kunal", url: "https://www.linkedin.com/in/iamkunal1001/" }],
  openGraph: {
    title: "Kunal — C1 Java Backend Engineer @ TCS",
    description:
      "Backend-focused software engineer specializing in scalable Java architectures, microservices, and high-throughput enterprise systems.",
    type: "website",
    locale: "en_US",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-[#0A0A0C] text-[#F4F4F6] antialiased selection:bg-amber-500/20 selection:text-amber-200">
        {children}
      </body>
    </html>
  );
}
