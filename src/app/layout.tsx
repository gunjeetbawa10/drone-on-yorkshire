import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Drone On Yorkshire | Commercial Aerial Photography & 4K Drone Media — Leeds",
  description:
    "CAA-compliant commercial drone photography, 4K aerial cinematography, construction progress, and property media from Park Place, Leeds LS1.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600&family=Space+Grotesk:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased selection:bg-[#F59E0B] selection:text-[#0B1014]">
        {children}
      </body>
    </html>
  );
}
