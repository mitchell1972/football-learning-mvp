import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FootballKicks - Learn Football the Fun Way!",
  description: "Interactive football learning platform for kids aged 6-11. Quizzes, challenges, mini-games and more!",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
