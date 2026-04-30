import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Light VR",
  description: "A responsive virtual reality landing experience converted from Figma.",
  metadataBase: new URL("https://example.com")
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
