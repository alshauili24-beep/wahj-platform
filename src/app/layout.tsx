import "./globals.css";
import type { Metadata } from "next";
export const dynamic = "force-dynamic";

import { LanguageProvider } from "@/components/LanguageProvider";
import { SessionProvider } from "@/components/SessionProvider";
import { auth } from "@/auth";

import { ThemeProvider } from "@/components/ThemeProvider";

export const metadata: Metadata = {
 title: "SHAAL | شعل للحلول الذكية",
 description:
 "منصة عمانية تربط العملاء بالفريلانسرز بخدمات التصميم، التسويق، التطوير، والمحتوى.",
 icons: {
 icon: "/favicon.ico",
 apple: "/icon.png",
 },
 openGraph: {
 title: "SHAAL | شعل للحلول الذكية",
 description:
 "منصة عمانية تربط العملاء بالفريلانسرز بخدمات التصميم والتسويق والتطوير.",
 images: ["/og.jpg"],
 },
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
 const session = await auth();

 return (
 <html suppressHydrationWarning>
 <head>
 <script
 dangerouslySetInnerHTML={{
 __html: `
 try {
 if (localStorage.getItem('shaal_theme') === 'dark' || (!('shaal_theme' in localStorage))) {
 document.documentElement.classList.add('dark');
 } else {
 document.documentElement.classList.remove('dark');
 }
 } catch (_) {}
 `,
 }}
 />
 </head>
 <body className="min-h-screen bg-theme-bg1 text-theme-text transition-colors duration-300 antialiased selection:bg-[var(--wahaj-primary)] selection:text-white">
 <SessionProvider>
 <ThemeProvider>
 <LanguageProvider>{children}</LanguageProvider>
 </ThemeProvider>
 </SessionProvider>
 </body>
 </html>
 );
}
