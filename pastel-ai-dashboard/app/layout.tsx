import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { QueryProvider } from "@/components/providers/query-provider";
import {
  Inter,
  Poppins,
  JetBrains_Mono,
} from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "Pastel AI Dashboard",
  description: "Premium pastel pink SaaS dashboard",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
<html lang="en" suppressHydrationWarning>
        <body
        className={`
          ${inter.variable}
          ${poppins.variable}
          ${mono.variable}
          antialiased
        `}
      >
       <ThemeProvider>
  <QueryProvider>
    {children}
  </QueryProvider>
</ThemeProvider>
      </body>
    </html>
  );
}