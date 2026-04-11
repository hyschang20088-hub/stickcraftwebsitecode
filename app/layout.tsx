import type { Metadata } from "next";
import { Baloo_2, Lato } from "next/font/google";
import "./globals.css";

const baloo2 = Baloo_2({
  variable: "--font-baloo2",
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
});

const lato = Lato({
  variable: "--font-lato",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "StickCraft — STEAM Education Initiative",
  description:
    "Open-source STEAM education kits bringing hands-on engineering to underserved classrooms.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" style={{ fontFamily: "var(--font-lato), sans-serif" }}>
      <body
        className={`${baloo2.variable} ${lato.variable} antialiased bg-white text-neutral-800`}
        style={{ fontFamily: "var(--font-lato), sans-serif" }}
      >
        {children}
      </body>
    </html>
  );
}
