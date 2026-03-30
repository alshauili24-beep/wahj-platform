"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { useLang } from "@/components/LanguageProvider";
import { useTheme } from "@/components/ThemeProvider";
import { useSession } from "next-auth/react";
import NavAuth from "@/components/NavAuth";
import NotificationBell from "@/components/NotificationBell";
import { Moon, Sun } from "lucide-react";

type NavItem = {
 id: string;
 href: string;
 labelAr: string;
 labelEn: string;
};

export default function Navbar() {
 const { lang, setLang, t } = useLang();
 const { theme, toggleTheme } = useTheme();
 const { data: session, status } = useSession();
 const pathname = usePathname();

 const [scrolled, setScrolled] = useState(false);
 const [open, setOpen] = useState(false);

 const items: NavItem[] = useMemo(
 () => [
 { id: "home", href: "#home", labelAr: "الرئيسية", labelEn: "Home" },
 { id: "services", href: "#services", labelAr: "الخدمات", labelEn: "Services" },
 { id: "how", href: "#how", labelAr: "كيف نشتغل", labelEn: "How it works" },
 { id: "contact", href: "#contact", labelAr: "تواصل", labelEn: "Contact" },
 ],
 []
 );

 useEffect(() => {
 const onScroll = () => setScrolled(window.scrollY > 10);
 onScroll();
 window.addEventListener("scroll", onScroll, { passive: true });
 return () => window.removeEventListener("scroll", onScroll);
 }, []);

 useEffect(() => {
 setOpen(false);
 }, [lang]);

 const handleNavClick = (e: React.MouseEvent, href: string) => {
 setOpen(false);

 if (pathname === "/") {
 e.preventDefault();
 const id = href.replace("#", "");
 const el = document.getElementById(id);
 if (el) {
 el.scrollIntoView({ behavior: "smooth", block: "start" });
 }
 }
 };

 return (
 <>
 <header className="fixed top-4 left-0 right-0 z-50">
 <div className="mx-auto w-[94%] max-w-7xl">
 <div
 className={[
 "glass glow-box rounded-[28px] border transition-all duration-300",
 scrolled
 ? "bg-[#0a1731]/80 py-2.5 shadow-[0_18px_55px_rgba(0,0,0,.32)]"
 : "bg-[#0a1731]/62 py-3.5",
 ].join(" ")}
 >
 <div className="px-4 md:px-6 flex items-center justify-between gap-4">
 {/* Brand */}
 <Link
 href="/"
 className="flex items-center gap-3 flex-1 md:flex-initial min-w-0"
 >
 <div className="relative h-11 w-11 md:h-12 md:w-12 rounded-2xl overflow-hidden glass border border-theme-border shrink-0">
 <Image
 src="/logo.png"
 alt="SHAAL / WAHAJ"
 fill
 priority
 sizes="48px"
 className="object-contain p-1.5"
 />
 </div>

 <div className="leading-tight truncate">
 <div className="flex items-center gap-2 truncate">
 <span className="font-black tracking-wide text-theme-text text-sm md:text-base truncate">
 {t("وهج", "WAHAJ")}
 </span>
 <span className="text-theme-soft hidden sm:inline">|</span>
 <span className="font-semibold text-theme-muted text-[11px] md:text-sm truncate">
 {t("منصة عمانية للمستقلين", "Omani freelance platform")}
 </span>
 </div>

 <div className="text-[10px] md:text-xs text-theme-muted truncate">
 {t(
 "اربط فكرتك بالشخص المناسب لتنفيذها",
 "Connect your idea with the right freelancer"
 )}
 </div>
 </div>
 </Link>

 {/* Desktop nav */}
 <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
 {items.map((it) => (
 <Link
 key={it.id}
 href={`/${it.href}`}
 onClick={(e) => handleNavClick(e, it.href)}
 className="text-theme-muted hover:text-theme-text transition"
 >
 {t(it.labelAr, it.labelEn)}
 </Link>
 ))}
 </nav>

 {/* Actions */}
 <div className="flex items-center gap-2">
 <button
 type="button"
 onClick={toggleTheme}
 className="rounded-2xl p-2.5 text-sm glass border border-theme-border hover:bg-theme-card transition flex items-center justify-center text-theme-text"
 aria-label="Toggle theme"
 >
 {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
 </button>

 <button
 type="button"
 onClick={() => setLang(lang === "ar" ? "en" : "ar")}
 className="hidden sm:inline-flex rounded-2xl px-3.5 py-2 text-sm glass border border-theme-border hover:bg-theme-card transition"
 aria-label="Toggle language"
 >
 {lang === "ar" ? "EN" : "عربي"}
 </button>

 <NotificationBell />
 <NavAuth />

 <button
 type="button"
 onClick={() => setOpen((v) => !v)}
 className="md:hidden rounded-2xl px-3 py-2 glass border border-theme-border hover:bg-theme-card transition flex flex-col gap-1 items-center justify-center"
 aria-label="Open menu"
 >
 <span className="block w-5 h-[2px] bg-white/80" />
 <span className="block w-5 h-[2px] bg-white/80" />
 <span className="block w-5 h-[2px] bg-white/80" />
 </button>
 </div>
 </div>

 {open && (
 <div className="md:hidden px-4 pb-4 pt-3">
 <div className="glass rounded-3xl border border-theme-border p-3 shadow-2xl">
 {pathname.startsWith("/dashboard") && (
 <div className="mb-4 space-y-2 border-b border-theme-border pb-4">
 <div className="text-[10px] font-bold text-theme-muted uppercase tracking-widest px-3 mb-2">
 {t("قائمة لوحة التحكم", "Dashboard Menu")}
 </div>

 {status === "authenticated" && session?.user?.role === "CLIENT" && (
 <div className="flex flex-col gap-1">
 <Link href="/dashboard/client" onClick={() => setOpen(false)} className="px-3 py-2 text-sm text-theme-muted hover:text-theme-text transition">
 {t("نظرة عامة", "Overview")}
 </Link>
 <Link href="/dashboard/client/requests" onClick={() => setOpen(false)} className="px-3 py-2 text-sm text-theme-muted hover:text-theme-text transition">
 {t("طلباتي", "My Requests")}
 </Link>
 <Link href="/dashboard/client/messages" onClick={() => setOpen(false)} className="px-3 py-2 text-sm text-theme-muted hover:text-theme-text transition">
 {t("الرسائل", "Messages")}
 </Link>
 <Link href="/dashboard/client/settings" onClick={() => setOpen(false)} className="px-3 py-2 text-sm text-theme-muted hover:text-theme-text transition">
 {t("الإعدادات", "Settings")}
 </Link>
 </div>
 )}

 {status === "authenticated" && session?.user?.role === "FREELANCER" && (
 <div className="flex flex-col gap-1">
 <Link href="/dashboard/freelancer" onClick={() => setOpen(false)} className="px-3 py-2 text-sm text-theme-muted hover:text-theme-text transition">
 {t("منصة العمل", "Overview")}
 </Link>
 <Link href="/dashboard/freelancer/jobs" onClick={() => setOpen(false)} className="px-3 py-2 text-sm text-theme-muted hover:text-theme-text transition">
 {t("ابحث عن عمل", "Find Work")}
 </Link>
 <Link href="/dashboard/freelancer/tasks" onClick={() => setOpen(false)} className="px-3 py-2 text-sm text-theme-muted hover:text-theme-text transition">
 {t("مهامي", "My Tasks")}
 </Link>
 <Link href="/dashboard/freelancer/messages" onClick={() => setOpen(false)} className="px-3 py-2 text-sm text-theme-muted hover:text-theme-text transition">
 {t("الرسائل", "Messages")}
 </Link>
 </div>
 )}
 </div>
 )}

 <div className="flex flex-col gap-2">
 {items.map((it) => (
 <Link
 key={it.id}
 href={`/${it.href}`}
 onClick={(e) => handleNavClick(e, it.href)}
 className="block w-full rounded-2xl px-3 py-2.5 text-sm bg-theme-card hover:bg-theme-card border border-theme-border transition"
 >
 {t(it.labelAr, it.labelEn)}
 </Link>
 ))}

 {!pathname.startsWith("/dashboard") && (
 <Link
 href="/#request"
 onClick={(e) => handleNavClick(e, "#request")}
 className="mt-1 block w-full text-center btn-primary"
 >
 {t("ابدأ الآن", "Get Started")}
 </Link>
 )}

 <button
 type="button"
 onClick={() => setLang(lang === "ar" ? "en" : "ar")}
 className="sm:hidden mt-1 rounded-2xl px-3 py-2.5 text-sm glass border border-theme-border hover:bg-theme-card transition"
 >
 {lang === "ar" ? "EN" : "عربي"}
 </button>

 <button
 type="button"
 onClick={toggleTheme}
 className="sm:hidden mt-1 rounded-2xl px-3 py-2.5 text-sm glass border border-theme-border hover:bg-theme-card transition flex items-center justify-center gap-2"
 >
 {theme === "dark" ? (
 <><Sun size={16}/> {t("الوضع الفاتح", "Light Mode")}</>
 ) : (
 <><Moon size={16}/> {t("الوضع الداكن", "Dark Mode")}</>
 )}
 </button>
 </div>
 </div>
 </div>
 )}
 </div>
 </div>
 </header>

 <div className="h-24" />
 </>
 );
}