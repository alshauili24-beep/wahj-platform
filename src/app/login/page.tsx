"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useLang } from "@/components/LanguageProvider";
import { loginAction } from "@/actions/auth-actions";
import { Eye, EyeOff, LogIn, Loader2 } from "lucide-react";

export default function LoginPage() {
 const { t, lang } = useLang();
 const router = useRouter();
 const isRTL = lang === "ar";

 const [email, setEmail] = useState("");
 const [password, setPassword] = useState("");
 const [remember, setRemember] = useState(false);
 const [show, setShow] = useState(false);
 const [loading, setLoading] = useState(false);
 const [errorMsg, setErrorMsg] = useState("");

 const canSubmit = email.trim() && password.length >= 4;

 async function onSubmit(e: React.FormEvent) {
 e.preventDefault();
 if (!canSubmit) return;

 setLoading(true);
 setErrorMsg("");

 const formData = new FormData();
 formData.append("email", email.trim());
 formData.append("password", password);
 formData.append("remember", remember ? "true" : "false");
 formData.append("redirectTo", "/dashboard");

 try {
 const res = await loginAction(undefined, formData);

 if (typeof res === "string" && res.length > 0) {
 setErrorMsg(res);
 setLoading(false);
 return;
 }

 // CRITICAL FIX: Refresh router state so layout.tsx refetches auth() session cookie successfully, solving stale navbar bugs.
 router.refresh();
 window.location.assign("/dashboard");
 } catch (err) {
 console.error(err);
 setErrorMsg("حدث خطأ أثناء تسجيل الدخول");
 setLoading(false);
 }
 }

 return (
 <main
 className="section-grid relative min-h-screen flex items-center justify-center px-6"
 dir={isRTL ? "rtl" : "ltr"}
 >
 {/* خلفيات وهج */}
 <div className="orb orb-primary w-[300px] h-[300px] top-[10%] right-[10%]" />
 <div className="orb orb-primary w-[400px] h-[400px] bottom-[10%] left-[10%] opacity-30" />

 <div className="w-full max-w-md">
 <form
 onSubmit={onSubmit}
 className="glass glow-box rounded-[30px] border border-theme-border p-6 md:p-8 space-y-5"
 >
 {/* عنوان */}
 <div className="text-center">
 <h1 className="text-3xl font-black text-glow text-[var(--wahaj-text)]">
 {t("تسجيل الدخول", "Login")}
 </h1>
 <p className="text-theme-muted mt-2 text-sm">
 {t(
 "ادخل إلى حسابك في منصة وهج",
 "Access your WAHAJ account"
 )}
 </p>
 </div>

 {/* Email */}
 <div>
 <label className="block text-sm mb-2 text-theme-muted">
 {t("البريد الإلكتروني", "Email")}
 </label>
 <input
 type="text"
 value={email}
 onChange={(e) => setEmail(e.target.value)}
 className="w-full rounded-2xl bg-theme-card border border-theme-border px-4 py-3 text-theme-text placeholder-[#111827]/40 placeholder-theme-muted focus:outline-none focus:border-[var(--wahaj-primary)] transition"
 placeholder="example@email.com"
 />
 </div>

 {/* Password */}
 <div>
 <label className="block text-sm mb-2 text-theme-muted">
 {t("كلمة المرور", "Password")}
 </label>

 <div className="relative">
 <input
 type={show ? "text" : "password"}
 value={password}
 onChange={(e) => setPassword(e.target.value)}
 className="w-full rounded-2xl bg-theme-card border border-theme-border px-4 py-3 text-theme-text placeholder-[#111827]/40 placeholder-theme-muted focus:outline-none focus:border-[var(--wahaj-primary)] transition"
 placeholder="••••••••"
 />

 <button
 type="button"
 onClick={() => setShow(!show)}
 className="absolute top-1/2 -translate-y-1/2 right-4 text-theme-muted hover:text-theme-text dark:hover:text-theme-text transition"
 dir="ltr"
 >
 {show ? <EyeOff size={18} /> : <Eye size={18} />}
 </button>
 </div>
 </div>

 {/* Remember Me */}
 <label className="flex items-center gap-2 text-sm text-theme-muted select-none cursor-pointer">
 <input
 type="checkbox"
 checked={remember}
 onChange={(e) => setRemember(e.target.checked)}
 className="rounded bg-theme-card border-theme-border h-4 w-4 cursor-pointer"
 />
 {t("تذكرني لفترة أطول", "Remember me")}
 </label>

 {/* Error */}
 {errorMsg && (
 <div className="text-red-400 text-sm text-center">
 {errorMsg}
 </div>
 )}

 {/* Button */}
 <button
 type="submit"
 disabled={!canSubmit || loading}
 className="btn-primary w-full flex items-center justify-center gap-2"
 >
 {loading ? (
 <>
 <Loader2 className="animate-spin w-4 h-4" />
 {t("جاري الدخول...", "Logging in...")}
 </>
 ) : (
 <>
 <LogIn className="w-4 h-4" />
 {t("دخول", "Login")}
 </>
 )}
 </button>

 {/* Register */}
 <div className="text-center text-sm text-theme-muted">
 {t("ما عندك حساب؟", "Don't have an account?")}{" "}
 <a
 href="/signup"
 className="text-[var(--wahaj-primary)] hover:underline"
 >
 {t("إنشاء حساب", "Sign up")}
 </a>
 </div>
 </form>
 </div>
 </main>
 );
}