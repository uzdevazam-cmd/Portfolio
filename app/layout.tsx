import type { Metadata } from "next";
import { Syne, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const syne = Syne({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-syne",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "Sa’dullayev A’zam — Full-Stack Dasturchi",
  description:
    "Sa’dullayev A’zamning shaxsiy portfoliosi. React, Next.js va Tailwind CSS asosida zamonaviy veb-ilovalar va ishonchli backend tizimlar yaratuvchi Full-Stack Dasturchi.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="uz"
      className={`${syne.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <body className="font-sans-body bg-[#09090b] text-[#fafaf9] antialiased overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}