"use client";

import Navbar from "@/components/Navbar";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useLang } from "@/components/LanguageProvider";
import { registerUser } from "@/actions/auth-actions";
// تأكدي من وجود هذه الأيقونات (أو استخدمي أي مكتبة أخرى مثل FontAwesome)
import { Eye, EyeOff, CheckCircle2, XCircle } from "lucide-react";

export default function SignupPage() {
 const { lang, t } = useLang();
 const router = useRouter();

 const [role, setRole] = useState<"Client" | "Freelancer">("Client");
 const [name, setName] = useState("");
 const [phone, setPhone] = useState("");
 const [email, setEmail] = useState("");
 const [password, setPassword] = useState("");
 const [showPassword, setShowPassword] = useState(false); // ميزة الرؤية
 const [agree, setAgree] = useState(false);
 const [loading, setLoading] = useState(false);
 const [error, setError] = useState("");

 const isRTL = lang === "ar";

 // معايير قوة كلمة المرور واللغة الإنجليزية
 const hasUpperCase = /[A-Z]/.test(password);
 const hasLowerCase = /[a-z]/.test(password);
 const hasNumber = /[0-9]/.test(password);
 const isEnglishOnly = /^[a-zA-Z0-9!@#$%^&*()_+={}\[\]:;"'<>,.?\/\\|`~ \-]+$/.test(password || "a");
 const isLongEnough = password.length >= 8;

 const isPasswordValid = isLongEnough && hasUpperCase && hasLowerCase && hasNumber && isEnglishOnly;

 const canSubmit =
 name.trim().length >= 2 &&
 phone.trim().length >= 8 &&
 email.trim().length > 3 &&
 isPasswordValid && // تعديل الشرط هنا
 agree &&
 !loading;

 async function onSubmit(e: React.FormEvent) {
 e.preventDefault();
 if (!canSubmit) return;

 setLoading(true);
 setError("");

 const formData = new FormData();
 formData.append("role", role.toUpperCase());
 formData.append("name", name);
 formData.append("phone", phone);
 formData.append("email", email);
 formData.append("password", password);

 const res = await registerUser(formData);

 if (res?.error) {
 setError(res.error);
 setLoading(false);
 } else {
 router.push("/login?signup=success");
 }
 }

 return (
 <>
 <Navbar />

 <main className="min-h-screen w-full pt-28 pb-16" dir={isRTL ? "rtl" : "ltr"}>
 <div
 className="fixed inset-0 -z-10"
 style={{
 background:
 "radial-gradient(900px 600px at 15% 20%, rgba(24,161,182,.28), transparent 60%), radial-gradient(900px 600px at 85% 25%, rgba(251,125,20,.20), transparent 55%), linear-gradient(180deg, #071f25, #0b3a45)",
 }}
 />

 <div className="mx-auto w-[92%] max-w-5xl grid lg:grid-cols-2 gap-10 items-center">
 <section className="order-2 lg:order-1">
 <div className="glass rounded-3xl border border-theme-border p-8">
 <span className="inline-flex items-center text-xs bg-theme-card border border-theme-border px-3 py-1 rounded-full">
 {t("ابدأ حسابك الآن", "Start your account now")}
 </span>

 <h1 className="mt-4 text-3xl md:text-4xl font-black leading-tight">
 {t("إنشاء حساب", "Create account")}
 <span className="block text-theme-muted text-xl md:text-2xl font-semibold mt-2">
 {t("وانطلق مع شعل", "and launch with SHAAL")}
 </span>
 </h1>

 <p className="mt-4 text-theme-muted leading-relaxed">
 {t("اختر نوع الحساب ثم أدخل بياناتك.", "Pick an account type and enter your details.")}
 </p>

 <div className="mt-6 text-sm text-theme-muted space-y-2">
 <div>• {t("واجهة عربية/إنجليزية", "Arabic/English UI")}</div>
 <div>• {t("هوية شعل (Teal / Orange)", "SHAAL colors (Teal / Orange)")}</div>
 </div>
 </div>
 </section>

 <section className="order-1 lg:order-2">
 <div className="glass rounded-3xl border border-theme-border p-8">
 <div className="flex items-center justify-between gap-4">
 <h2 className="text-2xl font-black">{t("سجّل الآن", "Sign up")}</h2>
 <Link href="/login" className="text-xs text-theme-muted hover:text-theme-text transition">
 {t("لديك حساب؟ دخول", "Have an account? Login")}
 </Link>
 </div>

 {error && (
 <div className="mt-4 p-3 bg-red-500/20 border border-red-500/30 rounded-xl text-red-200 text-sm">
 {error}
 </div>
 )}

 <div className="mt-5">
 <div className="text-sm text-theme-muted mb-2">{t("نوع الحساب", "Account type")}</div>
 <div className="grid grid-cols-2 gap-3">
 <button
 type="button"
 onClick={() => setRole("Client")}
 className={[
 "rounded-2xl px-4 py-3 border transition text-sm",
 role === "Client"
 ? "bg-theme-card border-theme-border"
 : "bg-theme-card border-theme-border hover:bg-theme-card",
 ].join(" ")}
 >
 <div className="font-bold">{t("عميل", "Client")}</div>
 <div className="text-xs text-theme-muted mt-1">{t("طلب خدمة", "Request service")}</div>
 </button>

 <button
 type="button"
 onClick={() => setRole("Freelancer")}
 className={[
 "rounded-2xl px-4 py-3 border transition text-sm",
 role === "Freelancer"
 ? "bg-theme-card border-theme-border"
 : "bg-theme-card border-theme-border hover:bg-theme-card",
 ].join(" ")}
 >
 <div className="font-bold">{t("فريلانسر", "Freelancer")}</div>
 <div className="text-xs text-theme-muted mt-1">{t("استلام مهام", "Receive tasks")}</div>
 </button>
 </div>
 </div>

 <form onSubmit={onSubmit} className="mt-6 space-y-4">
 <div>
 <label className="text-sm text-theme-muted">{t("الاسم", "Name")}</label>
 <input
 value={name}
 onChange={(e) => setName(e.target.value)}
 className="mt-2 w-full rounded-2xl px-4 py-3 bg-theme-card border border-theme-border focus:outline-none focus:border-theme-border"
 placeholder={t("مثال: طه الشعيلي", "e.g. Taha Al-Shaaili")}
 />
 </div>

 <div>
 <label className="text-sm text-theme-muted">{t("رقم الهاتف", "Phone number")}</label>
 <input
 value={phone}
 onChange={(e) => setPhone(e.target.value)}
 className="mt-2 w-full rounded-2xl px-4 py-3 bg-theme-card border border-theme-border focus:outline-none focus:border-theme-border"
 placeholder={t("مثال: 94720577", "e.g. 94720577")}
 inputMode="tel"
 />
 </div>

 <div>
 <label className="text-sm text-theme-muted">{t("البريد الإلكتروني", "Email")}</label>
 <input
 value={email}
 onChange={(e) => setEmail(e.target.value)}
 className="mt-2 w-full rounded-2xl px-4 py-3 bg-theme-card border border-theme-border focus:outline-none focus:border-theme-border"
 placeholder="example@domain.com"
 />
 </div>

 {/* حقل كلمة المرور المطور داخل تصميمك */}
 <div className="relative">
 <label className="text-sm text-theme-muted">{t("كلمة المرور", "Password")}</label>
 <div className="relative">
 <input
 type={showPassword ? "text" : "password"}
 value={password}
 onChange={(e) => setPassword(e.target.value)}
 className={`mt-2 w-full rounded-2xl px-4 py-3 bg-theme-card border focus:outline-none transition-all ${
 password && !isPasswordValid ? "border-orange-500/40" : "border-theme-border"
 }`}
 placeholder={t("يجب أن تكون قوية", "Must be strong")}
 />
 <button
 type="button"
 onClick={() => setShowPassword(!showPassword)}
 className={`absolute ${isRTL ? "left-4" : "right-4"} top-[60%] -translate-y-1/2 text-theme-muted hover:text-theme-text transition`}
 >
 {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
 </button>
 </div>

 {/* تفاصيل القوة - تظهر فقط عند الكتابة */}
 {password.length > 0 && (
 <div className="mt-2 grid grid-cols-2 gap-2 text-[10px] bg-theme-card p-3 rounded-xl border border-theme-border">
 <div className={`flex items-center gap-1.5 ${isLongEnough ? "text-teal-400" : "text-theme-soft"}`}>
 {isLongEnough ? <CheckCircle2 size={12}/> : <XCircle size={12}/>} {t("٨ أحرف+", "8+ chars")}
 </div>
 <div className={`flex items-center gap-1.5 ${(hasUpperCase && hasLowerCase) ? "text-teal-400" : "text-theme-soft"}`}>
 {(hasUpperCase && hasLowerCase) ? <CheckCircle2 size={12}/> : <XCircle size={12}/>} {t("A & a", "A & a")}
 </div>
 <div className={`flex items-center gap-1.5 ${hasNumber ? "text-teal-400" : "text-theme-soft"}`}>
 {hasNumber ? <CheckCircle2 size={12}/> : <XCircle size={12}/>} {t("أرقام", "Numbers")}
 </div>
 <div className={`flex items-center gap-1.5 ${isEnglishOnly ? "text-teal-400" : "text-red-400 font-bold"}`}>
 {isEnglishOnly ? <CheckCircle2 size={12}/> : <XCircle size={12}/>} {t("إنجليزية فقط", "English only")}
 </div>
 </div>
 )}
 </div>

 <label className="flex items-start gap-3 text-sm text-theme-muted select-none">
 <input
 type="checkbox"
 checked={agree}
 onChange={(e) => setAgree(e.target.checked)}
 className="mt-1 h-4 w-4"
 />
 <span>
 {t("أوافق على ", "I agree to ")}
 <Link href="/terms" className="text-[var(--wahaj-primary)] hover:underline" target="_blank">{t("الشروط والأحكام", "Terms")}</Link>
 {t(" و ", " & ")}
 <Link href="/privacy" className="text-[var(--wahaj-primary)] hover:underline" target="_blank">{t("سياسة الخصوصية", "Privacy Policy")}</Link>
 </span>
 </label>

 <button
 type="submit"
 disabled={!canSubmit}
 className={[
 "w-full rounded-2xl px-4 py-3 font-bold text-black transition",
 canSubmit ? "hover:scale-[1.01] active:scale-95" : "opacity-50 cursor-not-allowed",
 ].join(" ")}
 style={{
 background:
 "linear-gradient(135deg, var(--shaal-orange), var(--shaal-orange2))",
 }}
 >
 {loading ? t("جاري إنشاء الحساب...", "Creating account...") : t("إنشاء حساب", "Create account")}
 </button>

 <div className="flex items-center justify-between text-xs text-theme-muted">
 <Link href="/" className="hover:text-theme-text transition">
 {t("العودة للرئيسية", "Back to home")}
 </Link>
 <Link href="/login" className="hover:text-theme-text transition">
 {t("دخول", "Login")}
 </Link>
 </div>
 </form>
 </div>
 </section>
 </div>
 </main>
 </>
 );
}