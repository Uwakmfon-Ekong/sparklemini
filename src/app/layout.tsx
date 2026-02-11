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

  metadataBase: new URL("https://sparkle-mini.xyz"),
  title: "SparkleMini - The Mystical Unicorn of Crypto",
  description: "Join the magical journey of SparkleMini, the mystical unicorn of crypto!",
 icons: {
  icon: [
    { url: "/unicorn.png", sizes: "32x32", type: "image/png" },
  ],
},
openGraph: {
    title: "SparkleMini - The Mystical Unicorn of Crypto",
    description:
      "Join the magical journey of SparkleMini, the mystical unicorn of crypto!",
    url: "https://sparkle-mini.xyz",
    siteName: "SparkleMini",
    images: [
      {
        url: "/unicorn.png",
        width: 1200,
        height: 630,
        alt: "SparkleMini OG Image",
      },
    ],
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "SparkleMini - The Mystical Unicorn of Crypto",
    description:
      "Join the magical journey of SparkleMini, the mystical unicorn of crypto!",
    images: ["/unicorn.png"],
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
        {children}
      </body>
    </html>
  );
}
