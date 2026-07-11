import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GTV Motor 2004 | Vehicles, Prices & Test Drives in Phnom Penh",
  description:
    "Explore GTV vehicles and current prices, book a test drive, and visit the GTV Motor 2004 showroom in Phnom Penh.",
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "GTV Motor 2004",
    title: "GTV Motor 2004 | Phnom Penh Showroom",
    description: "Explore current GTV vehicles and prices, then book a personal test drive at our Street 2004 showroom.",
  },
  twitter: {
    card: "summary",
    title: "GTV Motor 2004 | Phnom Penh Showroom",
    description: "Explore current GTV vehicles and prices, then book a personal test drive in Phnom Penh.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#050505",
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
