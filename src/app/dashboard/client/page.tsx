"use client";

import { useLang } from "@/components/LanguageProvider";
import { useSession } from "next-auth/react";
import Link from "next/link";
import { FolderOpen, MessageSquare, PlusCircle, Sparkles } from "lucide-react";

export default function ClientDashboard() {
 const { lang, t } = useLang();
 const { data: session } = useSession();
 const user = session?.user;
 const isRTL = lang === "ar";

 return (
 <div className="space-y-6" dir={isRTL ? "rtl" : "ltr"}>
 <div className="glass glow-box rounded-[30px] border border-theme-border p-6 md:p-8 flex items-start justify-between gap-6 flex-wrap">
 <div>
 <div className="inline-flex items-center gap-2 hero-badge glass border border-theme-border text-theme-muted">
 <Sparkles className="w-4 h-4 text-[var(--wahaj-primary)]" />
 {t("لوحة العميل", "Client Dashboard")}
 </div>

 <h1 className="text-3xl md:text-4xl font-black mt-4 text-glow">
 {t("مرحباً، ", "Welcome, ")}
 {user?.name || t("عميل", "Client")}
 </h1>

 <p className="mt-3 text-theme-muted max-w-2xl leading-8">
 {t(
 "هنا يمكنك إدارة طلباتك ومتابعة العروض والرسائل بطريقة واضحة وسريعة بنفس هوية وهج الحديثة.",
 "Manage your requests, proposals, and messages with a clear modern WAHAJ experience."
 )}
 </p>
 </div>

 <div className="flex flex-wrap gap-3">
 <Link href="/dashboard/client/requests" className="btn-secondary">
 {t("عرض الطلبات", "View Requests")}
 </Link>

 <Link href="/dashboard/client/requests/new" className="btn-primary">
 {t("طلب جديد", "New Request")}
 </Link>
 </div>
 </div>

 <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4">
 <CardStat number="+12" label={t("إجمالي الطلبات", "Total Requests")} />
 <CardStat number="05" label={t("طلبات نشطة", "Active Requests")} />
 <CardStat number="18" label={t("العروض المستلمة", "Received Proposals")} />
 <CardStat number="03" label={t("رسائل جديدة", "New Messages")} />
 </div>

 <div className="grid lg:grid-cols-2 gap-5">
 <div className="glass glow-box rounded-[28px] border border-theme-border p-6 hover-lift">
 <div className="flex items-center gap-3">
 <div className="w-11 h-11 rounded-2xl flex items-center justify-center bg-[rgba(255,153,47,.14)] border border-[rgba(255,180,92,.24)] text-[var(--wahaj-primary)]">
 <FolderOpen className="w-5 h-5" />
 </div>
 <h2 className="text-xl font-bold">{t("مشاريعك النشطة", "Your Active Projects")}</h2>
 </div>

 <p className="text-theme-muted text-sm mt-4 leading-7">
 {t(
 "ستظهر هنا المشاريع أو الطلبات الجارية والمتابعة الحالية لكل مشروع.",
 "Your ongoing work and active projects will appear here."
 )}
 </p>
 </div>

 <div className="glass glow-box rounded-[28px] border border-theme-border p-6 hover-lift">
 <div className="flex items-center gap-3">
 <div className="w-11 h-11 rounded-2xl flex items-center justify-center bg-[rgba(255,153,47,.14)] border border-[rgba(255,180,92,.24)] text-[var(--wahaj-primary)]">
 <MessageSquare className="w-5 h-5" />
 </div>
 <h2 className="text-xl font-bold">{t("آخر العروض", "Recent Proposals")}</h2>
 </div>

 <p className="text-theme-muted text-sm mt-4 leading-7">
 {t(
 "هنا ستظهر عروض المستقلين على طلباتك حتى تستطيع المقارنة واختيار الأنسب.",
 "Freelancer proposals on your requests will show here for easy comparison."
 )}
 </p>
 </div>
 </div>

 <div className="glass glow-box rounded-[28px] border border-theme-border p-6">
 <div className="flex items-center gap-3">
 <div className="w-11 h-11 rounded-2xl flex items-center justify-center bg-[rgba(255,153,47,.14)] border border-[rgba(255,180,92,.24)] text-[var(--wahaj-primary)]">
 <PlusCircle className="w-5 h-5" />
 </div>
 <div>
 <h2 className="text-xl font-bold">{t("اختصار سريع", "Quick Action")}</h2>
 <p className="text-theme-muted text-sm mt-1">
 {t("يمكنك إنشاء طلب جديد مباشرة من هنا", "Create a new request directly from here")}
 </p>
 </div>
 </div>

 <div className="mt-5">
 <Link href="/dashboard/client/requests/new" className="btn-primary">
 {t("ابدأ طلب جديد", "Create New Request")}
 </Link>
 </div>
 </div>
 </div>
 );
}

function CardStat({ number, label }: { number: string; label: string }) {
 return (
 <div className="glass glow-box rounded-[24px] border border-theme-border p-5 text-center hover-lift">
 <div className="text-3xl font-black text-[var(--wahaj-primary)]">{number}</div>
 <div className="mt-2 text-sm text-theme-muted">{label}</div>
 </div>
 );
}