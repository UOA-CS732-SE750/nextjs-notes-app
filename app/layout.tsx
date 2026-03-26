import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"]
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"]
});

export const metadata: Metadata = {
  title: "Note Board - Next.js Demo",
  description: "A simple note board demonstrating Next.js features"
};

type RootLayoutProps = Readonly<{
  children: React.ReactNode;
}>;

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-slate-50 overflow-y-scroll">
        {/* Shared Layout Header */}
        <header className="bg-blue-600 text-white shadow-md">
          <div className="w-full md:w-3xl mx-auto px-4 py-4">
            <h1 className="text-2xl font-bold">📝 Note Board</h1>
            <p className="text-blue-100 text-sm">Next.js App Router Demo</p>
          </div>
        </header>

        <main className="flex-1 w-full md:w-3xl mx-auto px-4 py-8">{children}</main>

        <footer className="bg-slate-800 text-slate-300 text-center py-4 text-sm">
          Demo app showcasing Next.js features
        </footer>
      </body>
    </html>
  );
}
