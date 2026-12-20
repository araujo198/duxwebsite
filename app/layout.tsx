import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit" });
export const metadata: Metadata = { title: "DUX | Eventos Científicos e Tecnológicos", description: "Conferências, hackathons, workshops, olimpíadas de ciência e feiras de tecnologia." };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="pt" className={outfit.variable}><body className="bg-[#050505] font-sans text-white antialiased">{children}</body></html>;
}
