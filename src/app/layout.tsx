import type React from "react";
import "./globals.css";
import type { Metadata } from "next";
<<<<<<< HEAD
import { Rubik } from "next/font/google";
import { Toaster } from "react-hot-toast";

const rubik = Rubik({
  subsets: ["arabic"],
  variable: "--font-rubik",
});
=======
// import { ThemeProvider } from "@/components/theme-provider"
>>>>>>> b4ab048d5dd69c12fffc39fae8ba256fd7af786b

export const metadata: Metadata = {
  title: "إعداد التطبيق",
  description: "صفحة إعداد حساب المسؤول",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
<<<<<<< HEAD
    <html lang="ar" dir="rtl" className={rubik.className}>
      <body>
        {children}
        <Toaster position="top-center" reverseOrder={false} />
=======
    <html lang="ar" dir="rtl">
      <body>
        {/* <ThemeProvider attribute="class" defaultTheme="system" enableSystem> */}
        {children}
        {/* </ThemeProvider> */}
>>>>>>> b4ab048d5dd69c12fffc39fae8ba256fd7af786b
      </body>
    </html>
  );
}
