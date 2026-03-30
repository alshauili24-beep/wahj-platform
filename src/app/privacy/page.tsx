"use client";

import { useLang } from "@/components/LanguageProvider";
import Navbar from "@/components/Navbar";
import { MoveRight, MoveLeft } from "lucide-react";
import Link from "next/link";

export default function PrivacyPage() {
 const { lang, t } = useLang();
 const isRTL = lang === "ar";

 return (
 <>
 <Navbar />
 <main
 className="section-grid relative min-h-screen pt-32 pb-24 px-6"
 dir={isRTL ? "rtl" : "ltr"}
 >
 <div className="orb orb-primary w-[300px] h-[300px] top-[10%] left-[10%] opacity-40" />
 <div className="max-w-4xl mx-auto relative z-10">
 <Link
 href="/"
 className="inline-flex items-center gap-2 text-theme-muted hover:text-[var(--wahaj-primary)] transition mb-8 text-sm"
 >
 {isRTL ? <MoveRight size={16} /> : <MoveLeft size={16} />}
 {t("العودة للرئيسية", "Back to Home")}
 </Link>

 <div className="glass glow-box rounded-[30px] p-8 md:p-12 border border-theme-border space-y-8 text-theme-muted leading-8">
 <h1 className="text-3xl md:text-5xl font-black text-glow text-theme-text mb-6">
 {t("سياسة الخصوصية", "Privacy Policy")}
 </h1>

 {lang === "ar" ? (
 <>
 <div className="space-y-6">
 <p>
 <strong>تاريخ السريان:</strong> {new Date().toLocaleDateString("ar-EG")} <br />
 في منصة وهج، خصوصيتك هي أولوية قصوى بالنسبة لنا. توضح سياسة
 الخصوصية هذه كيفية جمع واستخدام وحماية معلوماتك الشخصية عند
 استخدامك لمنصتنا.
 </p>

 <div>
 <h2 className="text-2xl font-bold text-theme-text mb-3">
 ١. المعلومات التي نجمعها
 </h2>
 <p>
 عند التسجيل واستخدام منصة وهج، نقوم بجمع معلومات شخصية
 ضرورية لتقديم خدماتنا. يشمل ذلك:
 </p>
 <ul className="list-disc list-inside space-y-2 text-theme-muted mt-2">
 <li>
 <strong>التفاصيل الشخصية:</strong> الاسم الكامل، البريد
 الإلكتروني، رقم الهاتف، وبيانات الدخول للحساب.
 </li>
 <li>
 <strong>معلومات الملف الشخصي:</strong> النبذة الشخصية،
 المهارات، معرض الأعمال، والخبرات المهنية (بالنسبة
 للمستقلين).
 </li>
 <li>
 <strong>بيانات التواصل:</strong> الرسائل المتبادلة من
 خلال نظام المراسلة الداخلي للمنصة.
 </li>
 <li>
 <strong>البيانات التقنية:</strong> عنوان بروتوكول
 الإنترنت (IP)، نوع المتصفح، معلومات الجهاز، وإحصائيات
 الاستخدام على موقعنا.
 </li>
 </ul>
 </div>

 <div>
 <h2 className="text-2xl font-bold text-theme-text mb-3">
 ٢. كيف نستخدم بياناتك
 </h2>
 <p>نستخدم البيانات التي نجمعها بشكل حصري للأغراض التالية:</p>
 <ul className="list-disc list-inside space-y-2 text-theme-muted mt-2">
 <li>تشغيل وصيانة وتطوير منصة وهج.</li>
 <li>تسهيل الربط والتواصل المباشر بين العملاء والمستقلين.</li>
 <li>إرسال التحديثات المهمة المتعلقة بالحساب، والتنبيهات الأمنية، ورسائل الدعم الفني.</li>
 <li>تحسين تجربة المستخدم وتحليل أداء المنصة فنياً.</li>
 </ul>
 </div>

 <div>
 <h2 className="text-2xl font-bold text-theme-text mb-3">
 ٣. تدابير حماية البيانات
 </h2>
 <p>
 نحن نطبق إجراءات أمنية معتمدة وفق معايير الصناعة، بما في
 ذلك تشفير البيانات واستضافة الخوادم بشكل آمن، لحماية معلوماتك
 الشخصية من أي وصول، أو تعديل، أو إفشاء، أو إتلاف غير مصرح به.
 </p>
 </div>

 <div>
 <h2 className="text-2xl font-bold text-theme-text mb-3">
 ٤. استخدام ملفات تعريف الارتباط (Cookies)
 </h2>
 <p>
 تستخدم منصة وهج "ملفات تعريف الارتباط" (Cookies) والتقنيات
 المشابهة لحفظ تفضيلات جلساتك، ومصادقة المستخدمين، وجمع
 إحصائيات عامة. يمكنك التحكم في تفضيلات ملفات تعريف الارتباط
 عبر إعدادات متصفحك، مع العلم أن تعطيلها قد يحد من عمل بعض
 ميزات المنصة بكفاءة.
 </p>
 </div>

 <div>
 <h2 className="text-2xl font-bold text-theme-text mb-3">
 ٥. خدمات الأطراف الثالثة
 </h2>
 <p>
 قد نستخدم خدمات أطراف ثالثة موثوقة (مثل Google Analytics أو
 موفري خدمات المصادقة والبريد الإلكتروني الآمنة) للمساعدة في
 تشغيل منصتنا. تتمتع هذه الأطراف الثالثة بصلاحية الوصول فقط
 إلى البيانات الضرورية جداً لأداء مهامها المحددة، وهي ملزمة
 بعدم الكشف عنها أو استخدامها لأي أغراض أخرى.
 </p>
 </div>

 <div>
 <h2 className="text-2xl font-bold text-theme-text mb-3">
 ٦. سياسة مشاركة البيانات
 </h2>
 <p>
 <strong>
 لن تقوم منصة وهج أبداً ببيع، أو تأجير، أو المتاجرة ببياناتك
 الشخصية لأي أطراف ثالثة خارجية.
 </strong>{" "}
 قد نشارك المعلومات فقط إذا اقتضى القانون ذلك (مثل طلب قانوني
 رسمي من السلطات المختصة)، أو لحماية حقوق وسلامة منصة وهج
 ومستخدميها.
 </p>
 </div>

 <div>
 <h2 className="text-2xl font-bold text-theme-text mb-3">
 ٧. حقوق المستخدم
 </h2>
 <p>لك الحق الكامل في:</p>
 <ul className="list-disc list-inside space-y-2 text-theme-muted mt-2">
 <li>
 الوصول إلى معلوماتك الشخصية، أو تحديثها، أو تصحيحها في
 أي وقت من خلال إعدادات حسابك.
 </li>
 <li>
 طلب حذف حسابك نهائياً بجميع البيانات الشخصية المرتبطة به.
 </li>
 <li>
 إلغاء الاشتراك من الرسائل الترويجية أو التسويقية غير الأساسية.
 </li>
 </ul>
 </div>
 </div>
 </>
 ) : (
 <>
 <div className="space-y-6">
 <p>
 <strong>Effective Date:</strong> {new Date().toLocaleDateString("en-US")} <br />
 At WAHAJ, your privacy is a top priority. This Privacy Policy
 outlines how we collect, use, and protect your personal
 information when you use our platform.
 </p>

 <div>
 <h2 className="text-2xl font-bold text-theme-text mb-3">
 1. Information We Collect
 </h2>
 <p>
 When you register and use WAHAJ, we collect personal
 information necessary to provide our services. This
 includes:
 </p>
 <ul className="list-disc list-inside space-y-2 text-theme-muted mt-2">
 <li>
 <strong>Personal Details:</strong> Your full name, email
 address, phone number, and account credentials.
 </li>
 <li>
 <strong>Profile Information:</strong> Bios, skills,
 portfolio items, and professional experience (for
 Freelancers).
 </li>
 <li>
 <strong>Communication Data:</strong> Messages exchanged
 through the platform's internal messaging system.
 </li>
 <li>
 <strong>Technical Data:</strong> IP address, browser
 type, device information, and usage metrics on our website.
 </li>
 </ul>
 </div>

 <div>
 <h2 className="text-2xl font-bold text-theme-text mb-3">
 2. How We Use Your Data
 </h2>
 <p>We use the collected data strictly to:</p>
 <ul className="list-disc list-inside space-y-2 text-theme-muted mt-2">
 <li>Operate, maintain, and improve the WAHAJ platform.</li>
 <li>Facilitate connections and communication between Clients and Freelancers.</li>
 <li>Send important account updates, security alerts, and support messages.</li>
 <li>Enhance user experience and analyze platform performance.</li>
 </ul>
 </div>

 <div>
 <h2 className="text-2xl font-bold text-theme-text mb-3">
 3. Data Protection Measures
 </h2>
 <p>
 We implement standard industry security measures, including
 data encryption and secure server hosting, to protect your
 personal information from unauthorized access, alteration,
 disclosure, or destruction.
 </p>
 </div>

 <div>
 <h2 className="text-2xl font-bold text-theme-text mb-3">
 4. Cookies Usage
 </h2>
 <p>
 WAHAJ utilizes "cookies" and similar tracking technologies
 to store your session preferences, authenticate users, and
 gather generalized analytics. You can control cookie
 preferences through your browser settings, though disabling
 them may limit some platform features.
 </p>
 </div>

 <div>
 <h2 className="text-2xl font-bold text-theme-text mb-3">
 5. Third-Party Services
 </h2>
 <p>
 We may use trusted third-party services (such as Google
 Analytics or secure email/authentication providers) to assist
 in operating our platform. These third parties only have
 access to the data necessary to perform their specific tasks
 and are obligated not to disclose or use it for other purposes.
 </p>
 </div>

 <div>
 <h2 className="text-2xl font-bold text-theme-text mb-3">
 6. Data Sharing Policy
 </h2>
 <p>
 <strong>
 WAHAJ will never sell, rent, or trade your personal data
 to third parties.
 </strong>{" "}
 We may only share information if required by law (e.g., a formal
 legal request from authorities) or to protect the rights and
 safety of WAHAJ and its users.
 </p>
 </div>

 <div>
 <h2 className="text-2xl font-bold text-theme-text mb-3">
 7. Your Rights
 </h2>
 <p>You have the right to:</p>
 <ul className="list-disc list-inside space-y-2 text-theme-muted mt-2">
 <li>Access, update, or correct your personal information at any time via your account settings.</li>
 <li>Request the deletion of your account and associated personal data.</li>
 <li>Opt-out of non-essential promotional communications.</li>
 </ul>
 </div>
 </div>
 </>
 )}
 </div>
 </div>
 </main>
 </>
 );
}
