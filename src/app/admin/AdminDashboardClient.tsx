"use client";

import { useLang } from "@/components/LanguageProvider";
import {
 Users,
 FolderKanban,
 HandCoins,
 ShieldAlert,
 ArrowUpRight,
} from "lucide-react";

interface AdminDashboardProps {
 stats: {
 usersCount: number;
 projectsCount: number;
 proposalsCount: number;
 };
 users: any[];
 projects: any[];
}

export default function AdminDashboardClient({
 stats,
 users,
 projects,
}: AdminDashboardProps) {
 const { lang, t } = useLang();
 const isRTL = lang === "ar";

 return (
 <div className="space-y-6" dir={isRTL ? "rtl" : "ltr"}>
 <header className="glass glow-box rounded-[30px] border border-theme-border p-6 md:p-8 flex items-start justify-between gap-6 flex-wrap">
 <div>
 <div className="hero-badge glass inline-flex items-center gap-2 text-theme-muted border border-theme-border">
 <ShieldAlert className="w-4 h-4 text-[var(--wahaj-primary)]" />
 {t("لوحة تحكم المدير", "Admin Dashboard")}
 </div>

 <h1 className="mt-4 text-3xl md:text-4xl font-black text-glow">
 {t("مركز التحكم الكامل", "Central Control Panel")}
 </h1>

 <p className="mt-3 text-theme-muted max-w-2xl leading-8">
 {t(
 "تابع المستخدمين والمشاريع والعروض من واجهة موحدة بنفس هوية وهج الحديثة.",
 "Track users, projects, and proposals from one unified WAHAJ-themed control panel."
 )}
 </p>
 </div>
 </header>

 <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
 <StatCard
 label={t("إجمالي المستخدمين", "Total Users")}
 value={stats.usersCount}
 icon={<Users className="w-5 h-5" />}
 />
 <StatCard
 label={t("إجمالي المشاريع", "Total Projects")}
 value={stats.projectsCount}
 icon={<FolderKanban className="w-5 h-5" />}
 />
 <StatCard
 label={t("إجمالي العروض", "Total Proposals")}
 value={stats.proposalsCount}
 icon={<HandCoins className="w-5 h-5" />}
 />
 </div>

 <div className="grid lg:grid-cols-2 gap-6">
 <section className="glass glow-box rounded-[28px] border border-theme-border overflow-hidden">
 <div className="px-5 py-4 border-b border-theme-border flex justify-between items-center">
 <div>
 <h2 className="text-lg font-bold">{t("المستخدمون الجدد", "Recent Users")}</h2>
 <p className="text-theme-muted text-xs mt-1">
 {t("آخر الحسابات المسجلة في المنصة", "Latest registered accounts")}
 </p>
 </div>
 </div>

 <div className="overflow-x-auto">
 <table className="w-full text-sm">
 <thead className="bg-theme-card text-theme-muted">
 <tr>
 <th className={`px-5 py-4 ${isRTL ? "text-right" : "text-left"}`}>
 {t("المستخدم", "User")}
 </th>
 <th className={`px-5 py-4 ${isRTL ? "text-right" : "text-left"}`}>
 {t("الدور", "Role")}
 </th>
 <th className={`px-5 py-4 ${isRTL ? "text-right" : "text-left"}`}>
 {t("التاريخ", "Date")}
 </th>
 </tr>
 </thead>

 <tbody className="divide-y divide-white/5">
 {users.map((u) => (
 <tr key={u.id} className="hover:bg-theme-card transition">
 <td className="px-5 py-4">
 <div className="font-semibold text-theme-text">{u.name || "No Name"}</div>
 <div className="text-xs text-theme-muted mt-1">{u.email}</div>
 </td>

 <td className="px-5 py-4">
 <RoleBadge role={u.role} t={t} />
 </td>

 <td className="px-5 py-4 text-theme-muted">
 {new Date(u.createdAt).toLocaleDateString()}
 </td>
 </tr>
 ))}

 {users.length === 0 && (
 <tr>
 <td colSpan={3} className="p-6 text-center text-theme-muted">
 {t("لا يوجد مستخدمون", "No users found")}
 </td>
 </tr>
 )}
 </tbody>
 </table>
 </div>
 </section>

 <section className="glass glow-box rounded-[28px] border border-theme-border overflow-hidden">
 <div className="px-5 py-4 border-b border-theme-border flex justify-between items-center">
 <div>
 <h2 className="text-lg font-bold">{t("أحدث المشاريع", "Recent Projects")}</h2>
 <p className="text-theme-muted text-xs mt-1">
 {t("آخر المشاريع أو الطلبات المنشورة", "Latest posted projects")}
 </p>
 </div>
 </div>

 <div className="overflow-x-auto">
 <table className="w-full text-sm">
 <thead className="bg-theme-card text-theme-muted">
 <tr>
 <th className={`px-5 py-4 ${isRTL ? "text-right" : "text-left"}`}>
 {t("المشروع", "Project")}
 </th>
 <th className={`px-5 py-4 ${isRTL ? "text-right" : "text-left"}`}>
 {t("الحالة", "Status")}
 </th>
 <th className={`px-5 py-4 ${isRTL ? "text-right" : "text-left"}`}>
 {t("الميزانية", "Budget")}
 </th>
 </tr>
 </thead>

 <tbody className="divide-y divide-white/5">
 {projects.map((p) => (
 <tr key={p.id} className="hover:bg-theme-card transition">
 <td className="px-5 py-4">
 <div className="font-semibold text-theme-text">{p.title}</div>
 <div className="text-xs text-theme-muted mt-1">
 {t("بواسطة", "by")} {p.client?.name || p.client?.email}
 </div>
 </td>

 <td className="px-5 py-4">
 <span
 className={[
 "inline-flex rounded-full px-3 py-1 text-xs font-semibold border",
 p.status === "open"
 ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-400"
 : "bg-theme-card border-theme-border text-theme-muted",
 ].join(" ")}
 >
 {p.status === "open" ? t("مفتوح", "Open") : p.status}
 </span>
 </td>

 <td className="px-5 py-4 text-theme-muted">
 {p.budget} {t("ر.ع", "OMR")}
 </td>
 </tr>
 ))}

 {projects.length === 0 && (
 <tr>
 <td colSpan={3} className="p-6 text-center text-theme-muted">
 {t("لا توجد مشاريع", "No projects found")}
 </td>
 </tr>
 )}
 </tbody>
 </table>
 </div>
 </section>
 </div>

 <div className="glass glow-box rounded-[28px] border border-theme-border p-6">
 <div className="flex items-center gap-3">
 <div className="w-11 h-11 rounded-2xl flex items-center justify-center bg-[rgba(255,153,47,.14)] border border-[rgba(255,180,92,.24)] text-[var(--wahaj-primary)]">
 <ArrowUpRight className="w-5 h-5" />
 </div>
 <div>
 <h3 className="text-xl font-bold">{t("متابعة عامة", "General Monitoring")}</h3>
 <p className="text-theme-muted text-sm mt-1">
 {t(
 "يمكنك الآن توسيع نفس الأسلوب على صفحات المستخدمين والطلبات والشكاوى والمالية.",
 "You can now extend the same style to users, requests, complaints, and finance pages."
 )}
 </p>
 </div>
 </div>
 </div>
 </div>
 );
}

function StatCard({
 label,
 value,
 icon,
}: {
 label: string;
 value: number;
 icon: React.ReactNode;
}) {
 return (
 <div className="glass glow-box rounded-[26px] border border-theme-border p-6 hover-lift">
 <div className="flex items-center justify-between">
 <div className="w-11 h-11 rounded-2xl flex items-center justify-center bg-[rgba(255,153,47,.14)] border border-[rgba(255,180,92,.24)] text-[var(--wahaj-primary)]">
 {icon}
 </div>
 <div className="text-4xl font-black text-[var(--wahaj-primary)]">{value}</div>
 </div>

 <div className="mt-4 text-sm text-theme-muted">{label}</div>
 </div>
 );
}

function RoleBadge({
 role,
 t,
}: {
 role: string;
 t: (ar: string, en: string) => string;
}) {
 const map: Record<string, string> = {
 CLIENT: "bg-orange-500/10 border-orange-500/20 text-orange-300",
 FREELANCER: "bg-cyan-500/10 border-cyan-500/20 text-cyan-300",
 ADMIN: "bg-red-500/10 border-red-500/20 text-red-300",
 };

 const label =
 role === "CLIENT"
 ? t("عميل", "Client")
 : role === "FREELANCER"
 ? t("مستقل", "Freelancer")
 : role === "ADMIN"
 ? t("مدير", "Admin")
 : role;

 return (
 <span
 className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold border ${
 map[role] || "bg-theme-card border-theme-border text-theme-muted"
 }`}
 >
 {label}
 </span>
 );
}