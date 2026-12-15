import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { getProfile } from "@/lib/profile";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jb", display: "swap" });

const profile = getProfile();
const description = `${profile.headline}. ${profile.tagline}.`;

export const metadata: Metadata = {
  metadataBase: new URL(profile.links.website),
  title: `${profile.name} | ${profile.headline}`,
  description,
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    apple: { url: "/apple-touch-icon.png", sizes: "180x180" },
  },
  openGraph: {
    type: "website",
    url: profile.links.website,
    title: `${profile.name} | ${profile.headline}`,
    description,
    images: ["/avatar.jpg"],
  },
  twitter: { card: "summary", title: profile.name, description, images: ["/avatar.jpg"] },
};

// Runs before first paint so the saved look is applied without a flash of the other one.
const themeScript = `try{var t=localStorage.getItem("theme");if(t!=="clean"&&t!=="terminal")t="terminal";document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="terminal" className={`${inter.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
