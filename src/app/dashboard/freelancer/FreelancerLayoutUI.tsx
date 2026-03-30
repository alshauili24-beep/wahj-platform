"use client";

import { Sidebar, SideLink } from "@/components/Sidebar";
import Navbar from "@/components/Navbar";
import { useLang } from "@/components/LanguageProvider";
import {
 LayoutDashboard,
 Search,
 CheckSquare,
 Briefcase,
 MessageSquare,
 Settings,
} from "lucide-react";

export default function FreelancerLayoutUI({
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
 <div className="orb orb-primary w-[340px] h-[340px] top-[10%] left-[6%] opacity-40" />
 <div className="orb orb-primary w-[420px] h-[420px] bottom-[8%] right-[6%] opacity-24" />
 <div className="orb orb-soft w-[240px] h-[240px] top-[36%] right-[30%] opacity-25" />

 <div className="mx-auto w-[94%] max-w-7xl flex gap-6">
 <Sidebar
 title={t("منطقة المستقل", "Freelancer Area")}
 subtitle={t("ابحث عن الفرص ونفّذ أعمالك", "Find work and manage tasks")}
 >
 <SideLink href="/dashboard/freelancer" icon={<LayoutDashboard className="w-4 h-4" />}>
 {t("منصة العمل", "Overview")}
 </SideLink>

 <SideLink href="/dashboard/freelancer/jobs" icon={<Search className="w-4 h-4" />}>
 {t("ابحث عن عمل", "Find Work")}
 </SideLink>

 <SideLink href="/dashboard/freelancer/tasks" icon={<CheckSquare className="w-4 h-4" />}>
 {t("مهامي", "My Tasks")}
 </SideLink>

 <SideLink href="/dashboard/freelancer/portfolio" icon={<Briefcase className="w-4 h-4" />}>
 {t("معرض أعمالي", "Portfolio")}
 </SideLink>

 <SideLink href="/dashboard/freelancer/messages" icon={<MessageSquare className="w-4 h-4" />}>
 {t("الرسائل", "Messages")}
 </SideLink>

 <SideLink href="/dashboard/freelancer/settings" icon={<Settings className="w-4 h-4" />}>
 {t("الإعدادات", "Settings")}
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