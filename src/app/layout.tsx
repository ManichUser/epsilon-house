import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "./navbar";
import NousJoindre from "./components/NousJoindre";
import Footer from "./components/footer";



const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Epsilon House",
  description: "Découvrez les meilleurs logements avec Epsilon House.",
  viewport: "width=device-width, initial-scale=1.0",
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
    shortcut: "/favicon-32x32.png",
  },
  openGraph: {
    title: "Epsilon House",
    description: "Découvrez les meilleurs logements avec Epsilon House.",
    url: "https://www.epsilonhouse.com",
    siteName: "Epsilon House",
    images: [
      {
        url: "/LogoEps.png",
        width: 1200,
        height: 630,
        alt: "Epsilon House Preview",
      },
    ],
    type: "website",
  },
};



export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
  
}>) {

  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
      <Navbar></Navbar>
        {children}
        <NousJoindre></NousJoindre>
        <Footer></Footer>
      </body>
    </html>
  );
}
