import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import "react-toastify/dist/ReactToastify.css";
import { QueryProvider } from "@/components/QueryProvider";
import { getSession } from "@/utils/jwt";
import { Navbar } from "@/components/Navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "WhatBytes-Nextstep-Assignments",
  description: "An Assignments series from WhatBytes next-step course.",
};

export default async function RootLayout({ children }) {
  const user_data = await getSession();
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <QueryProvider>
          <Navbar user_data={user_data} />
          {children}
        </QueryProvider>
      </body>
    </html>
  );
}
