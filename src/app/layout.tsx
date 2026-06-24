import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GTV KAIN Cambodia | 7-Seater SUV",
  description:
    "A premium mobile-first GTV KAIN landing page for test drive requests in Cambodia.",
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
