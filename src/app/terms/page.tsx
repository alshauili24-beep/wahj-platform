"use client";

import { useLang } from "@/components/LanguageProvider";
import Navbar from "@/components/Navbar";
import { MoveRight, MoveLeft } from "lucide-react";
import Link from "next/link";

export default function TermsPage() {
 const { lang, t } = useLang();
 const isRTL = lang === "ar";

 return (
 <>
 <Navbar />
 <main
 className="section-grid relative min-h-screen pt-32 pb-24 px-6"
 dir={isRTL ? "rtl" : "ltr"}
 >
 <div className="orb orb-primary w-[300px] h-[300px] top-[10%] right-[10%] opacity-40" />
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
 {t("الشروط والأحكام", "Terms & Conditions")}
 </h1>

 {lang === "ar" ? (
 <>
 <div className="space-y-6">
 <p>
 <strong>مرحباً بكم في منصة وهج</strong> <br />
 أهلاً بك في منصة وهج ("نحن"، "المنصة"). وهج هي مساحة عمل حرة
 تربط بين العملاء الباحثين عن خدمات احترافية عالية الجودة
 والمستقلين ذوي الكفاءة في سلطنة عمان وخارجها. من خلال
 الوصول إلى منصتنا واستخدام خدماتنا، فإنك توافق على الالتزام
 بهذه الشروط والأحكام ("الشروط"). إذا كنت لا توافق على هذه
 الشروط، يُرجى عدم استخدام المنصة.
 </p>

 <div>
 <h2 className="text-2xl font-bold text-theme-text mb-3">
 ١. دور المنصة
 </h2>
 <p>
 تعمل منصة وهج حصرياً كوسيط رقمي يسهّل التواصل والربط بين
 العملاء ("العملاء") والمهنيين المستقلين ("المستقلين"). وهج
 ليست جهة توظيف، أو وكيلاً، أو طرفاً في أي عقد يتم إبرامه
 بين المستخدمين. أي اتفاق على إنجاز عمل يكون مباشرة بين
 العميل والمستقل.
 </p>
 </div>

 <div>
 <h2 className="text-2xl font-bold text-theme-text mb-3">
 ٢. حسابات المستخدمين والقواعد
 </h2>
 <ul className="list-disc list-inside space-y-2 text-theme-muted">
 <li>
 <strong>الأهلية:</strong> يجب ألا يقل عمرك عن ١٨ عاماً
 لإنشاء حساب في المنصة.
 </li>
 <li>
 <strong>صحة البيانات:</strong> توافق على تقديم معلومات
 دقيقة وحديثة وكاملة أثناء عملية التسجيل (يتضمن ذلك اسمك
 الحقيقي، بريدك الإلكتروني، ورقم هاتفك) وتحديثها
 باستمرار لضمان دقتها.
 </li>
 <li>
 <strong>أمان الحساب:</strong> أنت المسؤول بالكامل عن
 الحفاظ على سرية كلمة المرور الخاصة بك وعن جميع الأنشطة
 التي تتم من خلال حسابك.
 </li>
 <li>
 <strong>منع الحسابات الوهمية:</strong> يُحظر تماماً إنشاء
 حسابات احتيالية، أو انتحال شخصيات، أو إنشاء حسابات وهمية
 متعددة، وسيؤدي ذلك إلى الإغلاق الفوري للحساب.
 </li>
 </ul>
 </div>

 <div>
 <h2 className="text-2xl font-bold text-theme-text mb-3">
 ٣. مسؤوليات المستخدم
 </h2>
 <ul className="list-disc list-inside space-y-2 text-theme-muted">
 <li>
 <strong>مسؤوليات العميل:</strong> يجب على العملاء تقديم
 أوصاف واضحة وموجزة وقانونية للمشاريع المطلوبة. يُتوقع
 من العملاء مراجعة عروض المستقلين بعناية والتواصل
 بشفافية حول متطلبات العمل.
 </li>
 <li>
 <strong>مسؤوليات المستقل:</strong> يجب على المستقلين
 تقديم عروض فقط للمشاريع التي يمتلكون بالفعل الكفاءة
 والمهارة لإنجازها. يجب عليهم عرض مهاراتهم ومعرض
 أعمالهم وخبراتهم بصدق وأمانة.
 </li>
 </ul>
 </div>

 <div>
 <h2 className="text-2xl font-bold text-theme-text mb-3">
 ٤. نشر المشاريع وتقديم العروض
 </h2>
 <ul className="list-disc list-inside space-y-2 text-theme-muted">
 <li>
 <strong>المشاريع القانونية فقط:</strong> يجب أن تكون جميع
 المشاريع المنشورة قانونية، أخلاقية، ولا تنتهك أي
 قوانين محلية أو حقوق لأطراف ثالثة.
 </li>
 <li>
 <strong>السلوك المهني:</strong> يجب أن تظل جميع
 المراسلات بين العملاء والمستقلين عبر نظام رسائل وهج في
 إطار مهني واحترافي تام.
 </li>
 </ul>
 </div>

 <div>
 <h2 className="text-2xl font-bold text-theme-text mb-3">
 ٥. إخلاء المسؤولية عن المدفوعات
 </h2>
 <p>
 في هذه المرحلة، قد لا تدير منصة وهج جميع المعاملات المالية
 المباشرة بين العملاء والمستقلين. ما لم يتم معالجة
 المدفوعات بشكل واضح عبر بوابة الدفع الآمنة الداخلية الخاصة
 بالمنصة، فإن وهج غير مسؤولة عن حل النزاعات المالية، أو
 الفواتير غير المدفوعة، أو طلبات استرداد الأموال. أي
 مدفوعات خارجية يتم ترتيبها بين المستخدمين تتم على
 مسؤوليتهم الخاصة بالكامل.
 </p>
 </div>

 <div>
 <h2 className="text-2xl font-bold text-theme-text mb-3">
 ٦. الأنشطة المحظورة
 </h2>
 <p>يوافق المستخدمون على الامتناع عن:</p>
 <ul className="list-disc list-inside space-y-2 text-theme-muted mt-2">
 <li>استخدام المنصة لأنشطة غير قانونية، احتيالية، أو ضارة.</li>
 <li>مضايقة، أو إساءة، أو تهديد، أو إيذاء المستخدمين الآخرين.</li>
 <li>نشر محتوى مزعج (Spam)، أو مضلل، أو إعلانات غير مصرح بها.</li>
 <li>محاولة اختراق أنظمة المنصة، أو التحايل عليها، أو توزيع برمجيات خبيثة.</li>
 </ul>
 </div>

 <div>
 <h2 className="text-2xl font-bold text-theme-text mb-3">
 ٧. تعليق وإنهاء الحسابات
 </h2>
 <p>
 تحتفظ منصة وهج بالحق، وفقاً لتقديرها المطلق، في تعليق أو
 تعطيل أو إنهاء أي حساب يتبين أنه يخالف هذه الشروط، أو
 يتلقى بلاغات سلبية متكررة، أو يشارك في نشاط احتيالي،
 وذلك دون إشعار مسبق أو تحمل أي مسؤولية.
 </p>
 </div>

 <div>
 <h2 className="text-2xl font-bold text-theme-text mb-3">
 ٨. حدود المسؤولية
 </h2>
 <p>
 إلى أقصى حد يسمح به القانون، لن تكون منصة وهج مسؤولة عن أي
 أضرار مباشرة، أو غير مباشرة، أو عرضية، أو تبعية ناتجة عن
 استخدام المنصة أو عدم القدرة على استخدامها، أو عن سلوك أي
 مستخدم، أو عن مخرجات أو نتائج أي مشروع عمل حر يتم عبر
 المنصة.
 </p>
 </div>

 <div>
 <h2 className="text-2xl font-bold text-theme-text mb-3">
 ٩. القانون المطبق
 </h2>
 <p>
 تخضع هذه الشروط والأحكام وتُفسر وفقاً للقوانين المعمول بها
 في سلطنة عُمان. تخضع أي نزاعات تنشأ فيما يتعلق بهذه الشروط
 للاختصاص الحصري للمحاكم العُمانية.
 </p>
 </div>
 </div>
 </>
 ) : (
 <>
 <div className="space-y-6">
 <p>
 <strong>Welcome to WAHAJ</strong> <br />
 Welcome to WAHAJ ("we", "our", "us", or "the Platform").
 WAHAJ is a freelance marketplace connecting clients looking
 for high-quality professional services with skilled
 freelancers in Oman and beyond. By accessing or using our
 website, platform, and services, you agree to be bound by
 these Terms & Conditions ("Terms"). If you do not agree to
 these Terms, please do not use our platform.
 </p>

 <div>
 <h2 className="text-2xl font-bold text-theme-text mb-3">
 1. The Role of the Platform
 </h2>
 <p>
 WAHAJ acts strictly as an intermediary digital platform
 that facilitates the connection between clients
 ("Clients") and independent professionals ("Freelancers").
 WAHAJ is not an employer, broker, agent, or part of any
 contract formed between users. Any agreement for work is
 directly between the Client and the Freelancer.
 </p>
 </div>

 <div>
 <h2 className="text-2xl font-bold text-theme-text mb-3">
 2. User Accounts and Rules
 </h2>
 <ul className="list-disc list-inside space-y-2 text-theme-muted">
 <li>
 <strong>Eligibility:</strong> You must be at least 18
 years old to create an account.
 </li>
 <li>
 <strong>Accurate Data:</strong> You agree to provide
 accurate, current, and complete information during the
 registration process (including your real name, email,
 and phone number) and to update such information to keep
 it accurate.
 </li>
 <li>
 <strong>Account Security:</strong> You are responsible
 for safeguarding your account password and all activities
 that occur under your account.
 </li>
 <li>
 <strong>No Fake Accounts:</strong> The creation of
 fraudulent, impersonating, or multiple fake accounts is
 strictly prohibited and will result in immediate
 termination.
 </li>
 </ul>
 </div>

 <div>
 <h2 className="text-2xl font-bold text-theme-text mb-3">
 3. User Responsibilities
 </h2>
 <ul className="list-disc list-inside space-y-2 text-theme-muted">
 <li>
 <strong>Client Responsibilities:</strong> Clients must
 provide clear, concise, and legal project descriptions.
 Clients are expected to review Freelancer proposals
 carefully and communicate expectations clearly.
 </li>
 <li>
 <strong>Freelancer Responsibilities:</strong>
 Freelancers may only submit proposals for work they are
 genuinely qualified to complete. Freelancers must
 represent their skills, portfolio, and experience
 honestly.
 </li>
 </ul>
 </div>

 <div>
 <h2 className="text-2xl font-bold text-theme-text mb-3">
 4. Project Posting and Proposals
 </h2>
 <ul className="list-disc list-inside space-y-2 text-theme-muted">
 <li>
 <strong>Legal Projects Only:</strong> Projects posted
 must be legal, ethical, and not violate any local laws
 or third-party rights.
 </li>
 <li>
 <strong>Professional Conduct:</strong> All communication
 between Clients and Freelancers via WAHAJ messaging must
 remain professional.
 </li>
 </ul>
 </div>

 <div>
 <h2 className="text-2xl font-bold text-theme-text mb-3">
 5. Payments Disclaimer
 </h2>
 <p>
 At this stage, WAHAJ may not handle all direct monetary
 transactions between Clients and Freelancers. Unless
 unequivocally processed through WAHAJ's internal secure
 payment gateway, the Platform is not responsible for
 resolving financial disputes, unpaid invoices, or refund
 requests. Any external payments arranged between users are
 done at their own risk.
 </p>
 </div>

 <div>
 <h2 className="text-2xl font-bold text-theme-text mb-3">
 6. Prohibited Activities
 </h2>
 <p>Users agree NOT to:</p>
 <ul className="list-disc list-inside space-y-2 text-theme-muted mt-2">
 <li>Use the Platform for illegal, fraudulent, or malicious activities.</li>
 <li>Harass, abuse, threaten, or harm other users.</li>
 <li>Post spam, misleading content, or unauthorized advertisements.</li>
 <li>Attempt to bypass the platform's systems, hack, or distribute malware.</li>
 </ul>
 </div>

 <div>
 <h2 className="text-2xl font-bold text-theme-text mb-3">
 7. Account Suspension and Termination
 </h2>
 <p>
 WAHAJ reserves the right, at its sole discretion, to
 suspend, disable, or terminate any user account that
 violates these Terms, receives consistent negative
 reports, or engages in fraudulent activity, without prior
 notice or liability.
 </p>
 </div>

 <div>
 <h2 className="text-2xl font-bold text-theme-text mb-3">
 8. Limitation of Liability
 </h2>
 <p>
 To the maximum extent permitted by law, WAHAJ shall not be
 liable for any direct, indirect, incidental, or
 consequential damages resulting from the use or inability
 to use the platform, the conduct of any user, or the
 outcome of any freelance project.
 </p>
 </div>

 <div>
 <h2 className="text-2xl font-bold text-theme-text mb-3">
 9. Governing Law
 </h2>
 <p>
 These Terms shall be governed by and construed in
 accordance with the laws of the Sultanate of Oman. Any
 disputes arising in connection with these terms shall be
 subject to the exclusive jurisdiction of the Omani courts.
 </p>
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
