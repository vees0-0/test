import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "YouTube",
  description: "Enjoy the videos and music you love, upload original content, and share it all with friends, family, and the world on YouTube.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased bg-[#0f0f0f] text-[#f1f1f1]">
        {children}
      </body>
    </html>
  );
}
