"use client";

import { useMemo, useState } from "react";
import { useLang } from "@/components/LanguageProvider";
import { submitServiceRequest } from "@/actions/requests";
import { Loader2, CheckCircle } from "lucide-react";

type ServiceOpt = {
 id: string;
 ar: string;
 en: string;
};

export default function RequestService() {
 const { t, lang } = useLang();

 const [loading, setLoading] = useState(false);
 const [success, setSuccess] = useState(false);

 const services: ServiceOpt[] = useMemo(
 () => [
 { id: "social", ar: "إدارة منصات التواصل", en: "Social Media Management" },
 { id: "design", ar: "تصميم الجرافيك", en: "Graphic Design" },
 { id: "dev", ar: "تطوير المواقع والتطبيقات", en: "Web & App Development" },
 { id: "video", ar: "تصوير ومونتاج", en: "Video Production" },
 { id: "other", ar: "خدمة أخرى", en: "Other" },
 ],
 []
 );

 const budgets = useMemo(
 () => [
 {
 id: "economy",
 titleAr: "اقتصادي",
 titleEn: "Economy",
 descAr: "مناسب للمهام السريعة",
 descEn: "Best for quick tasks",
 },
 {
 id: "mid",
 titleAr: "متوسط",
 titleEn: "Standard",
 descAr: "أفضل توازن جودة/سعر",
 descEn: "Best quality/price balance",
 },
 {
 id: "pro",
 titleAr: "احترافي",
 titleEn: "Pro",
 descAr: "للبراندات والمتطلبات الكبيرة",
 descEn: "For brands & larger requirements",
 },
 ],
 []
 );

 const durations = useMemo(
 () => [
 { id: "1-2", ar: "1-2 يوم", en: "1-2 days" },
 { id: "3-7", ar: "3-7 أيام", en: "3-7 days" },
 { id: "7-14", ar: "7-14 يوم", en: "7-14 days" },
 { id: "14+", ar: "أكثر من 14 يوم", en: "14+ days" },
 ],
 []
 );

 const [serviceId, setServiceId] = useState<string>("design");
 const [name, setName] = useState("");
 const [phone, setPhone] = useState("");
 const [brief, setBrief] = useState("");
 const [budget, setBudget] = useState("mid");
 const [duration, setDuration] = useState("3-7");

 const selectedService = services.find((s) => s.id === serviceId);

 async function handleSubmit() {
 if (!name || !phone || !brief) {
 alert(t("يرجى تعبئة جميع الحقول", "Please fill all fields"));
 return;
 }

 setLoading(true);
 const formData = new FormData();
 formData.append("name", name);
 formData.append("phone", phone);
 formData.append("service", selectedService ? t(selectedService.ar, selectedService.en) : serviceId);
 formData.append("budget", budgets.find(b => b.id === budget)?.titleEn || budget);
 formData.append("timeline", duration);
 formData.append("brief", brief);

 try {
 await submitServiceRequest(formData);
 setName("");
 setPhone("");
 setBrief("");
 setSuccess(true);
 setTimeout(() => setSuccess(false), 5000);
 } catch (error) {
 console.error(error);
 alert(t("حدث خطأ ما", "Something went wrong"));
 } finally {
 setLoading(false);
 }
 }

 return (
 <section id="request" className="mt-10">
 <div className="glass rounded-[1.75rem] border border-theme-border p-6 md:p-10">
 
 {/* Header Section */}
 <div className="flex items-start justify-between gap-6 flex-wrap mb-10">
 <div className="text-right">
 <h3 className="text-3xl font-bold">{t("اطلب خدمة الآن من شعل", "Request a service now from shaal")}</h3>
 <p className="mt-2 text-theme-muted">
 {t(
 "أعطنا البيانات، وخلال وقت قصير نرشّح لك أفضل فريلانسر/فريق يناسب مشروعك.",
 "Share details and we’ll quickly match you with the best freelancer/team."
 )}
 </p>
 </div>

 <a
 href="#services"
 className="rounded-2xl px-5 py-3 font-semibold bg-theme-card border border-theme-border hover:bg-theme-card transition"
 >
 {t("رجوع للخدمات", "Back to services")}
 </a>
 </div>

 <div className="grid lg:grid-cols-12 gap-8">
 
 {/* Main Form Fields (8 Columns on Large Screens) */}
 <div className="lg:col-span-7 xl:col-span-8 order-2 lg:order-1 space-y-8 text-right">
 
 {/* 1. Service Chips */}
 <div>
 <label className="block text-sm text-theme-muted mb-4 font-medium">{t("اختر نوع الخدمة", "Choose a service")}</label>
 <div className="flex flex-wrap gap-2 justify-end">
 {services.map((s) => (
 <button
 key={s.id}
 type="button"
 onClick={() => setServiceId(s.id)}
 className={`rounded-2xl px-5 py-2.5 text-sm border transition-all duration-300 ${
 serviceId === s.id 
 ? "bg-theme-card border-theme-border shadow-lg scale-105" 
 : "bg-theme-card border-theme-border hover:bg-theme-card"
 }`}
 >
 {t(s.ar, s.en)}
 </button>
 ))}
 </div>
 </div>

 {/* 2. Contact Fields */}
 <div className="grid md:grid-cols-2 gap-6">
 <div className="space-y-2">
 <label className="block text-sm text-theme-muted">{t("الاسم", "Name")}</label>
 <input
 value={name}
 onChange={(e) => setName(e.target.value)}
 className="w-full rounded-2xl bg-theme-card border border-theme-border px-4 py-3.5 outline-none focus:border-theme-border transition"
 placeholder={t("مثال: طه الشعيلي", "e.g. Taha Alshaaili")}
 />
 </div>

 <div className="space-y-2">
 <label className="block text-sm text-theme-muted">{t("رقم التواصل", "Phone")}</label>
 <input
 value={phone}
 onChange={(e) => setPhone(e.target.value)}
 className="w-full rounded-2xl bg-theme-card border border-theme-border px-4 py-3.5 outline-none focus:border-theme-border transition text-right"
 placeholder="9472XXXX"
 />
 </div>
 </div>

 {/* 3. Brief Textarea */}
 <div className="space-y-2">
 <label className="block text-sm text-theme-muted">{t("وصف الطلب (Brief)", "Request brief")}</label>
 <textarea
 value={brief}
 onChange={(e) => setBrief(e.target.value)}
 className="w-full min-h-[160px] rounded-2xl bg-theme-card border border-theme-border px-4 py-3.5 outline-none focus:border-theme-border transition"
 placeholder={t("اكتب الهدف + التفاصيل + أمثلة تعجبك + أي ملاحظات…", "Write goal + details + references + notes…")}
 />
 </div>
 </div>

 {/* Sidebar: Budget & Timeline (4 Columns on Large Screens) */}
 <div className="lg:col-span-5 xl:col-span-4 order-1 lg:order-2">
 <div className="rounded-3xl border border-theme-border bg-theme-card p-6 md:p-8 text-right backdrop-blur-sm">
 
 {/* Budget Section with returning descriptions */}
 <div className="mb-8">
 <div className="text-sm text-theme-muted mb-4 font-bold tracking-wide">{t("الميزانية", "Budget")}</div>
 <div className="grid gap-3">
 {budgets.map((b) => (
 <button
 key={b.id}
 type="button"
 onClick={() => setBudget(b.id)}
 className={`rounded-2xl border p-4 text-right transition-all group ${
 budget === b.id 
 ? "bg-theme-card border-theme-border shadow-xl" 
 : "bg-theme-card border-theme-border hover:bg-theme-card"
 }`}
 >
 <div className="font-bold text-[15px] mb-1">{t(b.titleAr, b.titleEn)}</div>
 <div className={`text-[11px] leading-relaxed transition-colors ${
 budget === b.id ? "text-theme-muted" : "text-theme-muted group-hover:text-theme-muted"
 }`}>
 {t(b.descAr, b.descEn)}
 </div>
 </button>
 ))}
 </div>
 </div>

 {/* Duration Section (Visual Grid) */}
 <div className="mb-8">
 <div className="text-sm text-theme-muted mb-4 font-bold tracking-wide">{t("المدة المتوقعة", "Timeline")}</div>
 <div className="grid grid-cols-2 gap-2">
 {durations.map((d) => (
 <button
 key={d.id}
 type="button"
 onClick={() => setDuration(d.id)}
 className={`rounded-xl py-3.5 text-xs font-semibold border transition-all ${
 duration === d.id 
 ? "bg-theme-card border-theme-border shadow-md" 
 : "bg-theme-card border-theme-border hover:bg-theme-card"
 }`}
 >
 {t(d.ar, d.en)}
 </button>
 ))}
 </div>
 </div>

 {/* Submit & Success */}
 <div className="space-y-4 pt-4 border-t border-theme-border">
 <button
 onClick={handleSubmit}
 disabled={loading || success}
 className="w-full rounded-2xl py-4 font-bold text-black shadow-lg transition-all active:scale-95 disabled:opacity-50 flex items-center justify-center gap-2"
 style={{
 background: "linear-gradient(135deg, var(--shaal-orange), var(--shaal-orange2))",
 }}
 >
 {loading ? (
 <>
 <Loader2 className="w-5 h-5 animate-spin" />
 {t("جاري الإرسال...", "Sending...")}
 </>
 ) : (
 t("إرسال الطلب الآن", "Submit Request Now")
 )}
 </button>

 {success && (
 <div className="flex items-center justify-center gap-2 text-green-400 text-sm font-bold animate-in fade-in slide-in-from-bottom-2">
 <CheckCircle className="w-5 h-5" />
 <span>{t("تم إرسال طلبك بنجاح!", "Request sent successfully!")}</span>
 </div>
 )}
 </div>

 </div>
 </div>

 </div>
 </div>
 </section>
 );
}