"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLang } from "@/components/LanguageProvider";
import { ChevronLeft, ChevronRight, Home, Shield } from "lucide-react";

export function Sidebar({
 children,
 title,
 subtitle,
 showAdminLink = false,
}: {
 children: React.ReactNode;
 title?: string;
 subtitle?: string;
 showAdminLink?: boolean;
}) {
 const { t, lang } = useLang();
 const isRTL = lang === "ar";

 return (
 <aside className="w-[290px] shrink-0 hidden lg:block">
 <div className="sticky top-28">
 <div className="glass glow-box rounded-[30px] border border-theme-border overflow-hidden">
 <div className="p-5 border-b border-theme-border">
 <div className="text-[11px] uppercase tracking-[0.22em] text-theme-soft font-bold">
 {title || t("لوحة التحكم", "Dashboard")}
 </div>
 <div className="mt-2 text-lg font-black text-theme-text">
 {subtitle || t("إدارة سريعة وواضحة", "Clear and fast management")}
 </div>
 </div>

 <div className="p-3 space-y-2">
 {children}

 {showAdminLink && (
 <SideLink href="/admin" icon={<Shield className="w-4 h-4" />}>
 {t("لوحة الأدمن", "Admin Panel")}
 </SideLink>
 )}
 </div>

 <div className="p-4 border-t border-theme-border">
 <Link
 href="/"
 className="flex items-center justify-between rounded-2xl px-4 py-3 text-sm text-theme-muted bg-theme-card border border-theme-border hover:bg-theme-card hover:text-theme-text transition"
 >
 <span className="flex items-center gap-2">
 <Home className="w-4 h-4" />
 {t("العودة للرئيسية", "Back to Home")}
 </span>

 {isRTL ? (
 <ChevronLeft className="w-4 h-4 opacity-70" />
 ) : (
 <ChevronRight className="w-4 h-4 opacity-70" />
 )}
 </Link>
 </div>
 </div>
 </div>
 </aside>
 );
}

export function SideLink({
 href,
 children,
 icon,
}: {
 href: string;
 children: React.ReactNode;
 icon?: React.ReactNode;
}) {
 const pathname = usePathname();
 const isActive = pathname === href || pathname.startsWith(`${href}/`);

 return (
 <Link
 href={href}
 className={[
 "group flex items-center justify-between gap-3 rounded-2xl px-4 py-3 text-sm border transition-all duration-300",
 isActive
 ? "bg-[linear-gradient(135deg,rgba(255,153,47,.18),rgba(255,180,92,.08))] border-[rgba(255,180,92,.25)] text-theme-text shadow-[0_8px_30px_rgba(255,153,47,.10)]"
 : "bg-theme-card border-theme-border text-theme-muted hover:bg-theme-card hover:border-theme-border hover:text-theme-text",
 ].join(" ")}
 >
 <span className="flex items-center gap-3 min-w-0">
 <span
 className={[
 "flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border transition",
 isActive
 ? "bg-[rgba(255,153,47,.16)] border-[rgba(255,180,92,.26)] text-[var(--wahaj-primary)]"
 : "bg-theme-card border-theme-border text-theme-muted group-hover:text-theme-text",
 ].join(" ")}
 >
 {icon || <span className="w-1.5 h-1.5 rounded-full bg-current" />}
 </span>

 <span className="font-semibold truncate">{children}</span>
 </span>

 <span
 className={[
 "w-2.5 h-2.5 rounded-full transition",
 isActive ? "bg-[var(--wahaj-primary)] shadow-[0_0_16px_rgba(255,153,47,.55)]" : "bg-theme-card",
 ].join(" ")}
 />
 </Link>
 );
}