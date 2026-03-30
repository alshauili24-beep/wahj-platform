"use client";

import { Sidebar, SideLink } from "@/components/Sidebar";
import Navbar from "@/components/Navbar";
import { useLang } from "@/components/LanguageProvider";
import {
 LayoutDashboard,
 FileText,
 MessageSquare,
 Settings,
 Briefcase,
} from "lucide-react";

export default function ClientLayoutUI({
 children,
}: {
 children: React.ReactNode;
}) {
 const { t, lang } = useLang();
 const isRTL = lang === "ar";

 return (
 <>
 <Navbar />
 <main
 className="section-grid relative min-h-screen w-full pt-24 pb-10"
 dir={isRTL ? "rtl" : "ltr"}
 >
 <div className="orb orb-primary w-[340px] h-[340px] top-[8%] right-[6%] opacity-45" />
 <div className="orb orb-primary w-[420px] h-[420px] bottom-[5%] left-[5%] opacity-25" />
 <div className="orb orb-soft w-[260px] h-[260px] top-[32%] left-[36%] opacity-25" />

 <div className="mx-auto w-[94%] max-w-7xl flex gap-6">
 <Sidebar
 title={t("منطقة العميل", "Client Area")}
 subtitle={t("أدر طلباتك ومشاريعك بسهولة", "Manage your requests easily")}
 >
 <SideLink href="/dashboard/client" icon={<LayoutDashboard className="w-4 h-4" />}>
 {t("نظرة عامة", "Overview")}
 </SideLink>

 <SideLink href="/dashboard/client/requests" icon={<FileText className="w-4 h-4" />}>
 {t("طلباتي", "My Requests")}
 </SideLink>

 <SideLink href="/dashboard/client/messages" icon={<MessageSquare className="w-4 h-4" />}>
 {t("الرسائل", "Messages")}
 </SideLink>

 <SideLink href="/dashboard/client/settings" icon={<Settings className="w-4 h-4" />}>
 {t("الإعدادات", "Settings")}
 </SideLink>

 <SideLink href="/dashboard/freelancer/jobs" icon={<Briefcase className="w-4 h-4" />}>
 {t("استكشف المستقلين", "Explore Freelancers")}
 </SideLink>
 </Sidebar>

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