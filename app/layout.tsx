import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "next-themes";
import { ThemeToggle } from "@/components/ui/ThemeToggle";  // 新增

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Guidance App",  // 优化 SEO
  description: "A modern guidance platform built with Next.js",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <nav className="glass fixed top-4 right-4 z-50 p-4">  {/* 玻璃导航 */}
            <ThemeToggle />
          </nav>
          <main className="min-h-screen pt-20 p-8">  {/* 加 padding 避开固定 nav */}
            {children}
          </main>
        </ThemeProvider>
      </body>
    </html>
  );
}