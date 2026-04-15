import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Reset | Mood Regulation Tool",
  description: "A behavior modification and emotional regulation tool.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
