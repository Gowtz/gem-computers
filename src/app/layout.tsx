import type { Metadata } from "next";
import "./globals.css";
import { LenisProvider } from "@/hooks/useLenis";

export const metadata: Metadata = {
  title: "Gem Computers — Everything Tech. All in One Place.",
  description:
    "Premium IT hardware, laptops, custom PC builds, expert repairs, CCTV surveillance, and networking solutions under one roof.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-white text-[#20252A] antialiased selection:bg-[#4779DB]/15 selection:text-[#20252A]">
        <LenisProvider>{children}</LenisProvider>
      </body>
    </html>
  );
}
