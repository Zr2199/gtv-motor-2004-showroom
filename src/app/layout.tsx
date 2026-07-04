import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GTV Motor 2004 | Vehicles, Prices & Test Drives",
  description:
    "Explore GTV vehicles and current prices, book a test drive, and visit the GTV Motor 2004 showroom in Phnom Penh.",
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
    <html lang="en" className="h-full scroll-smooth antialiased">
      <body className="min-h-full bg-[#050505] text-[#f5f5f2]">
        {children}
      </body>
    </html>
  );
}
