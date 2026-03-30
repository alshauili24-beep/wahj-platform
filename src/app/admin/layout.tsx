"use client";

import Navbar from "@/components/Navbar";
import Link from "next/link";
import {
 LayoutDashboard,
 Users,
 MessageSquare,
 FileText,
 DollarSign,
 ShieldAlert,
 ChevronLeft,
 ChevronRight,
 Home,
} from "lucide-react";
import { useLang } from "@/components/LanguageProvider";
import { usePathname } from "next/navigation";

export default function AdminLayout({
 children,
}: {
 children: React.ReactNode;
}) {
 const { t, lang } = useLang();
 const pathname = usePathname();
 const isRTL = lang === "ar";

 return (
 <>
 <Navbar />
 <main
 className="section-grid relative min-h-screen w-full pt-24 pb-10"
 dir={isRTL ? "rtl" : "ltr"}
 >
 <div className="orb orb-primary w-[340px] h-[340px] top-[10%] right-[8%] opacity-40" />
 <div className="orb orb-primary w-[440px] h-[440px] bottom-[5%] left-[5%] opacity-22" />
 <div className="orb orb-soft w-[260px] h-[260px] top-[36%] left-[34%] opacity-22" />

 <div className="mx-auto w-[94%] max-w-7xl flex gap-6">
 <aside className="w-[290px] shrink-0 hidden lg:block">
 <div className="sticky top-28">
 <div className="glass glow-box rounded-[30px] border border-theme-border overflow-hidden">
 <div className="p-5 border-b border-theme-border">
 <div className="text-[11px] uppercase tracking-[0.22em] text-theme-soft font-bold">
 {t("منطقة الأدمن", "Admin Area")}
 </div>
 <div className="mt-2 text-lg font-black text-theme-text">
 {t("التحكم والإشراف الكامل", "Control & supervision")}
 </div>
 </div>

 <div className="p-3 space-y-2">
 <AdminNavLink
 href="/admin"
 icon={<LayoutDashboard className="w-4 h-4" />}
 label={t("الرئيسية", "Dashboard")}
 pathname={pathname}
 />
 <AdminNavLink
 href="/admin/users"
 icon={<Users className="w-4 h-4" />}
 label={t("المستخدمين", "Users")}
 pathname={pathname}
 />
 <AdminNavLink
 href="/admin/requests"
 icon={<FileText className="w-4 h-4" />}
 label={t("الطلبات", "Requests")}
 pathname={pathname}
 />
 <AdminNavLink
 href="/admin/messages"
 icon={<MessageSquare className="w-4 h-4" />}
 label={t("الرسائل", "Messages")}
 pathname={pathname}
 />
 <AdminNavLink
 href="/admin/complaints"
 icon={<ShieldAlert className="w-4 h-4" />}
 label={t("الشكاوى", "Complaints")}
 pathname={pathname}
 />
 <AdminNavLink
 href="/admin/finance"
 icon={<DollarSign className="w-4 h-4" />}
 label={t("المالية", "Finance")}
 pathname={pathname}
 />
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

 <section className="flex-1 min-w-0">
 <div className="glass glow-box rounded-[30px] border border-theme-border p-3 sm:p-4 md:p-5">
 {children}
 </div>
 </section>
 </div>
 </main>
 </>
 );
}

function AdminNavLink({
 href,
 icon,
 label,
 pathname,
}: {
 href: string;
 icon: React.ReactNode;
 label: string;
 pathname: string;
}) {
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
 {icon}
 </span>
 <span className="font-semibold truncate">{label}</span>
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