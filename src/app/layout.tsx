import type { Metadata } from "next";
import { Instrument_Serif } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const instrumentSerif = Instrument_Serif({
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-instrument-serif",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://grahambunt.com"),
  title: "Graham Bunt — Product Designer",
  description:
    "Graham Bunt is a product designer based on the Jersey Shore.",
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: "/icon.png",
    shortcut: "/icon.png",
    apple: "/icon.png",
  },
  formatDetection: {
    email: false,
  },
  openGraph: {
    title: "Graham Bunt — Product Designer",
    description:
      "Graham Bunt is a product designer based on the Jersey Shore.",
    url: "https://grahambunt.com",
    siteName: "Graham Bunt",
    images: [
      {
        url: "/home-hero-portrait.jpg",
        width: 1000,
        height: 978,
        alt: "Graham Bunt",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Graham Bunt — Product Designer",
    description:
      "Graham Bunt is a product designer based on the Jersey Shore.",
    images: ["/home-hero-portrait.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${instrumentSerif.variable} font-sans-preview antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
