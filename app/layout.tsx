import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";

import "./globals.css";
import CartIcon from "@/components/CartIcon";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "MPC Full Stack Developer Intern Assessment",
  description: "Thank you for the opportunity.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${jakarta.className} antialiased container mx-auto`}
      >
        <div className="flex justify-between p-5 items-center">
          <h1 className="text-3xl font-bold">Shop</h1>
          <CartIcon/>
        </div>
        {children}
      </body>
    </html>
  );
}
