import type { Metadata } from "next";
import "./globals.css";
import NavBar from "../Layouts/NavBar";
import Footer from "../Layouts/Footer";
export const metadata: Metadata = {
  title: "The Ark Spa",
  description: "Experience relaxation and rejuvenation like never before.",
};

import { ReactNode } from "react";
import Offers from "@/Components/Offers";

interface RootLayoutProps {
  children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en">
      
      <body>
        <Offers/>
        <NavBar/>
        {children}
        <Footer/>
        </body>
    </html>
  );
}
