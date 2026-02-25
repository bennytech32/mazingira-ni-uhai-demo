import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css"; // Hii ndiyo inayoleta Tailwind CSS kufanya kazi!

// Tunaandaa font ya kisasa ya Inter
const inter = Inter({ subsets: ["latin"] });

// Hizi ni taarifa za SEO (Search Engine Optimization)
export const metadata: Metadata = {
  title: "Mazingira ni Uhai | Kilwa Masoko",
  description: "Tunahamasisha kilimo bora na utunzaji wa mazingira wilayani Kilwa na maeneo jirani.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="sw" className="scroll-smooth">
      <body className={`${inter.className} antialiased bg-slate-50 text-slate-800`}>
        {/* Hapa ndipo kurasa zote (kama page.tsx) zinapowekwa */}
        {children}
      </body>
    </html>
  );
}