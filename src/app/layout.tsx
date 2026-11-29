import type { Metadata } from "next";
import "./globals.css";
import { Cursor } from "@/components/Cursor";

export const metadata: Metadata = {
  title: "marvel. — Prathamesh Jadhav",
  description:
    "marvel. — Portfolio of Prathamesh Jadhav: full-stack web, design, development, automation, and AI systems.",
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Geist:wght@300;400;500;600&family=Instrument+Serif:ital@0;1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <Cursor />
        <div className="page-reveal" id="page-root">
          {children}
        </div>
      </body>
    </html>
  );
}
