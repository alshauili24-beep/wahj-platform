"use client";

import { useLang } from "@/components/LanguageProvider";
import { useState } from "react";

export default function Contact() {
 const { t } = useLang();
 const [suggestion, setSuggestion] = useState("");
 const [loading, setLoading] = useState(false);
 const [showModal, setShowModal] = useState(false); // حالة التحكم في نافذة النجاح

 const phone = "96896105670";
 const email = "shaalsmarts@gmail.com";
 const msg = encodeURIComponent(
 t(
 "السلام عليكم",
 "Hi"
 )
 );
 const waLink = `https://api.whatsapp.com/send?phone=${phone}&text=${msg}`;

 async function handleSuggestion() {
 if (!suggestion.trim()) return;
 setLoading(true);
 try {
 const { submitComplaint } = await import("@/actions/complaints");
 await submitComplaint(suggestion);
 
 // إظهار نافذة النجاح المخصصة بدلاً من alert المتصفح
 setShowModal(true);
 setSuggestion("");
 } catch (e) {
 // تنبيه بسيط في حالة الخطأ
 alert(t("حدث خطأ، يرجى المحاولة لاحقاً", "An error occurred, please try again later"));
 } finally {
 setLoading(false);
 }
 }

 return (
 <section id="contact" className="py-24 relative">
 <div className="max-w-6xl mx-auto px-6">
 {/* Main Contact Card */}
 <div className="glass rounded-[1.75rem] border border-theme-border p-7 md:p-10 text-right mb-8">
 <div className="flex items-end justify-between gap-6 flex-wrap">
 <div>
 <h2 className="text-3xl font-bold">{t("تواصل معنا", "Contact")}</h2>
 <p className="mt-2 text-theme-muted leading-relaxed">
 {t("خلّنا نفهم احتياجك بسرعة ونقترح أفضل حل.", "Tell us what you need and we’ll propose the best solution.")}
 </p>
 </div>

 <a
 href="#services"
 className="rounded-2xl px-5 py-3 font-semibold bg-theme-card border border-theme-border hover:bg-theme-card transition"
 >
 {t("رجوع للخدمات", "Back to services")}
 </a>
 </div>

 <div className="mt-10 grid md:grid-cols-3 gap-6">
 <div className="rounded-2xl border border-theme-border bg-theme-card p-6">
 <div className="text-sm text-theme-muted">{t("واتساب", "WhatsApp")}</div>
 <div className="mt-2 text-xl font-bold" dir="ltr">+968 9610 5670</div>
 <a
 href={waLink}
 target="_blank"
 rel="noreferrer"
 className="mt-4 inline-flex items-center justify-center w-full rounded-2xl px-5 py-3 font-semibold text-black"
 style={{
 background:
 "linear-gradient(135deg, var(--shaal-orange), var(--shaal-orange2))",
 }}
 >
 {t("ارسل رسالة واتساب", "Message on WhatsApp")}
 </a>
 </div>

 <div className="rounded-2xl border border-theme-border bg-theme-card p-6">
 <div className="text-sm text-theme-muted">{t("البريد الإلكتروني", "Email")}</div>
 <div className="mt-2 text-lg font-bold truncate">{email}</div>
 <a
 href={`mailto:${email}`}
 className="mt-4 inline-flex items-center justify-center w-full rounded-2xl px-5 py-3 font-semibold bg-theme-card hover:bg-theme-card text-theme-text transition"
 >
 {t("ارسل إيميل", "Send Email")}
 </a>
 </div>

 <div className="rounded-2xl border border-theme-border bg-theme-card p-6">
 <div className="text-sm text-theme-muted">{t("سرعة الرد", "Response time")}</div>
 <div className="mt-2 text-xl font-bold">{t("خلال وقت قصير", "Quick reply")}</div>
 <div className="mt-3 text-sm text-theme-muted leading-relaxed">
 {t("بنرد عليك ونحدد أفضل خيار حسب احتياجك.", "We’ll respond and recommend the best option for you.")}
 </div>
 </div>
 </div>
 </div>

 {/* Suggestion / Complaint Box */}
 <div className="glass rounded-[1.75rem] border border-theme-border p-7 md:p-10 text-right">
 <h3 className="text-xl font-bold mb-4">{t("مقترح أو شكوى", "Suggestion or Complaint")}</h3>
 <p className="text-theme-muted text-sm mb-4">
 {t("ارسل لنا أي ملاحظة أو مقترح لتحسين تجربتك معنا.", "Send us any note or suggestion to improve your experience with us.")}
 </p>
 <textarea
 value={suggestion}
 onChange={(e) => setSuggestion(e.target.value)}
 placeholder={t("اكتب هنا...", "Type here...")}
 className="w-full bg-theme-card border border-theme-border rounded-xl p-4 text-theme-text focus:outline-none focus:border-theme-border h-32 resize-none"
 />
 <div className="mt-4 flex justify-end">
 <button
 onClick={handleSuggestion}
 disabled={loading || !suggestion.trim()}
 className="bg-theme-card hover:bg-theme-card disabled:opacity-50 text-theme-text px-6 py-2 rounded-xl font-bold transition"
 >
 {loading ? t("جاري الإرسال...", "Sending...") : t("إرسال", "Send")}
 </button>
 </div>
 </div>
 </div>

 {/* Custom Success Modal - نافذة النجاح المخصصة */}
 {showModal && (
 <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-theme-card backdrop-blur-md">
 <div className="glass border border-theme-border rounded-[2.5rem] p-10 max-w-sm w-full text-center shadow-2xl animate-in fade-in zoom-in duration-300">
 <div className="w-20 h-20 bg-green-500/20 text-green-400 rounded-full flex items-center justify-center mx-auto mb-6 text-4xl">
 ✓
 </div>
 <h3 className="text-2xl font-bold mb-3 text-theme-text">
 {t("تم الإرسال!", "Success!")}
 </h3>
 <p className="text-theme-muted mb-8 leading-relaxed">
 {t("تم إرسال مقترحك بنجاح، شكرًا لك على تواصلك.", "Your suggestion has been sent successfully, thank you for reaching out.")}
 </p>
 <button
 onClick={() => setShowModal(false)}
 className="w-full py-4 rounded-2xl font-bold text-black transition-all hover:scale-[1.02] active:scale-95"
 style={{
 background: "linear-gradient(135deg, var(--shaal-orange), var(--shaal-orange2))"
 }}
 >
 {t("موافق", "OK")}
 </button>
 </div>
 </div>
 )}
 </section>
 );
}