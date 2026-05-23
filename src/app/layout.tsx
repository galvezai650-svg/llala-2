import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "LCF - LIGA CALDENSE DE FUTBOL",
  description: "LCF - LIGA CALDENSE DE FUTBOL",
  icons: {
    icon: "https://www.image2url.com/r2/default/images/1779495714425-4dfa54cb-7696-48f4-9a8b-4543984365e8.png",
    apple: "https://www.image2url.com/r2/default/images/1779495714425-4dfa54cb-7696-48f4-9a8b-4543984365e8.png",
  },
  openGraph: {
    title: "LCF - LIGA CALDENSE DE FUTBOL",
    description: "LCF - LIGA CALDENSE DE FUTBOL",
    images: [{
      url: "https://www.image2url.com/r2/default/images/1779495714425-4dfa54cb-7696-48f4-9a8b-4543984365e8.png",
    }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
        style={{ margin: 0, padding: 0, overflow: 'hidden' }}
      >
        {children}
      </body>
    </html>
  );
}
