"use client";

import { useState } from "react";
import { useLang } from "@/components/LanguageProvider";
import Navbar from "@/components/Navbar";
import { MoveRight, MoveLeft, ChevronDown, ChevronUp } from "lucide-react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

export default function FAQPage() {
 const { lang, t } = useLang();
 const isRTL = lang === "ar";
 const [openCategory, setOpenCategory] = useState<number>(0);
 const [openQuestionId, setOpenQuestionId] = useState<string | null>(null);

 const toggleQuestion = (id: string) => {
 setOpenQuestionId((prev) => (prev === id ? null : id));
 };

 const faqData = {
 ar: [
 {
 title: "أسئلة عامة",
 items: [
 {
 id: "ar-gen-1",
 q: "ما هي منصة وهج؟",
 a: "وهج هي منصة عمل حر (Freelance) متطورة تتخذ من سلطنة عمان مقراً لها. صُممت لربط العملاء بأفضل الكفاءات والمهارات المستقلة لإنجاز مشاريعهم بسرعة واحترافية وبطريقة منظمة.",
 },
 {
 id: "ar-gen-2",
 q: "كيف تعمل المنصة؟",
 a: "الآلية بسيطة: ينشر العميل تفاصيل مشروعه مجاناً، ثم يقوم المستقلون المؤهلون بتقديم عروضهم (Proposals) لإنجاز العمل. يختار العميل العرض الأنسب، ويبدأ الطرفان العمل والتواصل عبر المنصة حتى التسليم النهائي.",
 },
 {
 id: "ar-gen-3",
 q: "هل المنصة مخصصة لعُمان فقط؟",
 a: "وهج مساحة عمل تنطلق بهوية عمانية وتدعم الكفاءات المحلية بقوة، لكنها ترحب بالعملاء والمستقلين من مختلف الدول لتعزيز تبادل الخبرات وتقديم أفضل مستويات الجودة.",
 },
 {
 id: "ar-gen-4",
 q: "هل التسجيل في المنصة مجاني؟",
 a: "نعم، التسجيل في منصة وهج مجاني بالكامل لكلا الطرفين (العملاء والمستقلين). لا توجد أي رسوم لإنشاء حساب المستقل وعرض مهاراته، ولا لتسجيل العميل ونشر مشاريعه.",
 },
 ],
 },
 {
 title: "للعملاء",
 items: [
 {
 id: "ar-cli-1",
 q: "كيف أقوم بنشر مشروع؟",
 a: 'بمجرد تسجيل الدخول كعميل، اضغط على زر "انشر مشروعاً"، وقم بتعبئة تفاصيل طلبك (العنوان، الوصف، المهارات المطلوبة، والميزانية المتوقعة). كلما كانت التفاصيل أوضح، زادت فرصة حصولك على عروض دقيقة من المستقلين.',
 },
 {
 id: "ar-cli-2",
 q: "كيف أختار المستقل المناسب لمشروعي؟",
 a: "ننصحك بمراجعة عروض المستقلين بعناية، والاطلاع على التقييمات السابقة، ومعرض أعمالهم (Portfolio). يمكنك كذلك التواصل معهم عبر نظام المحادثات الداخلي للتأكد من فهمهم الكامل لمتطلبات المشروع قبل الموافقة.",
 },
 {
 id: "ar-cli-3",
 q: "هل يمكنني التفاوض على السعر؟",
 a: "بالتأكيد. يمكنك مناقشة الميزانية، ومراحل العمل، وتفاصيل التسليم مع المستقل من خلال الرسائل قبل قبول العرض أو توظيفه لتصلوا لأسعار ترضي الطرفين.",
 },
 {
 id: "ar-cli-4",
 q: "ماذا أفعل إذا لم أكن راضياً عن العمل المنجز؟",
 a: "تعتمد المنصة على التواصل المستمر بين الطرفين. إذا لم يلبّ العمل توقعاتك، يرجى طلب تعديلات من المستقل بناءً على المتفق عليه مسبقاً. وفي حال نشوب خلاف جوهري، يمكن الاستعانة بفريق دعم وهج للمساعدة في التسوية.",
 },
 {
 id: "ar-cli-5",
 q: "هل يمكنني إلغاء المشروع بعد نشره؟",
 a: "نعم، يمكنك إلغاء المشروع طالما أنك لم تقبل أي عرض من المستقلين بعد ولم يتم إسناد المشروع لأحد. بمجرد بدء العمل، تخضع عملية الإلغاء لسياسات الشروط والأحكام لحماية حقوق الطرفين.",
 },
 ],
 },
 {
 title: "للمستقلين",
 items: [
 {
 id: "ar-fre-1",
 q: "كيف أبدأ كمستقل في وهج؟",
 a: 'الأمر سهل! سجل حسابك كـ "فريلانسر"، أكمل ملفك الشخصي بنبذة احترافية، وأضف أفضل أعمالك في معرض الصور. بعد ذلك يمكنك تصفح المشاريع المفتوحة وتقديم عروضك عليها.',
 },
 {
 id: "ar-fre-2",
 q: "كيف أقدم عرضاً لمشروع؟",
 a: 'عندما تجد مشروعاً يناسب مهاراتك، انقر على "تقديم عرض" (Submit Proposal). اكتب رسالة احترافية توضح كيف ستنجز العمل، وضع السعر المقترح ومدة التنفيذ.',
 },
 {
 id: "ar-fre-3",
 q: "هل يمكنني التقديم على أكثر من مشروع في نفس الوقت؟",
 a: "نعم، لا يوجد حد لعدد المشاريع التي يمكنك التقديم عليها. ومع ذلك، ننصحك بالتقديم فقط على المشاريع التي تمتلك الوقت والخبرة الكافية لإنجازها بجودة عالية.",
 },
 {
 id: "ar-fre-4",
 q: "كيف أزيد من فرص توظيفي وقبول عروضي؟",
 a: "الملف الشخصي المكتمل والاحترافي هو سر نجاحك. تأكد من إدراج نماذج من أعمالك السابقة، بكتابة عرضٍ (Proposal) مُخصص يناقش احتياجات العميل مباشرة بدلاً من الرسائل الجاهزة، وطلب تقييم بعد تسليم أي مشروع.",
 },
 {
 id: "ar-fre-5",
 q: "هل يمكنني العمل مع أكثر من عميل في وقت واحد؟",
 a: "بالتأكيد! كمستقل، أنت مدير نفسك. يمكنك إدارة عدة مشاريع في وقت واحد طالما أنك قادر على الالتزام بمواعيد التسليم ومعايير الجودة المطلوبة.",
 },
 ],
 },
 {
 title: "المدفوعات والثقة",
 items: [
 {
 id: "ar-pay-1",
 q: "كيف يتم احتساب ومعالجة المدفوعات؟",
 a: "في منصة وهج، نسعى لتوفير بوابات دفع سريعة وسهلة. تتم مناقشة جميع الاتفاقيات على المنصة، وحين اكتمال ميزة الدفع المتكاملة، سيتم الاحتفاظ بالمبلغ بشكل آمن وتسليمه للمستقلين عند إنجاز المهام المطلوبة عبر نظام الدفع الخاص بنا.",
 },
 {
 id: "ar-pay-2",
 q: "هل طرق الدفع آمنة ضمن المنصة؟",
 a: "نعم، خصوصية وأمان تعاملاتكم هي أولويتنا. نحن نعتمد على بروتوكولات تشفير قياسية ومزودي خدمات موثوقين لضمان عدم تعرض أموالك لأية مخاطر.",
 },
 {
 id: "ar-pay-3",
 q: "هل تقتطع المنصة عمولة على المشاريع؟",
 a: "نعم، بهدف استمرارية تطوير المنصة وتوفير الدعم لخدمة بيئة العمل الحر، سيتم اقتطاع نسبة عمولة بسيطة وتنافسية من قيمة المشاريع المُنفصلة تُقتطع عند تنفيذ عمليات الدفع (سيتم الإعلان عن تفاصيل النسبة في قسم المدفوعات قريباً).",
 },
 {
 id: "ar-pay-4",
 q: "هل يمكنني التعامل مالياً مع المستقل أو العميل خارج المنصة؟",
 a: "نحن نمنع ونتجنب التعاملات الخارجية لضمان حماية جميع حقوقك (المالية والقانونية). أي تعامل مالي خارج منصة وهج يُفقدك حق الرجوع لدعم المنصة لضمان حقك في حال وقوع أي نزاع أو احتيال.",
 },
 ],
 },
 {
 title: "الحساب والأمان",
 items: [
 {
 id: "ar-sec-1",
 q: "هل بياناتي الشخصية محفوظة بأمان؟",
 a: "بالتأكيد. أمان بياناتك مأخوذ بأقصى درجات الجدية عبر تطبيقات التشفير المتقدمة والخوادم الآمنة، ولن نشارك أو نبيع بياناتك مطلقاً لأي أطراف ثالثة لأغراض تجارية.",
 },
 {
 id: "ar-sec-2",
 q: "ماذا أفعل في حال نسيت كلمة المرور الخاصة بي؟",
 a: 'تستطيع بسهولة النقر على خيار "نسيت كلمة المرور" (Forgot Password) الموجود في صفحة الدخول، واتباع الخطوات لاستعادة حسابك عبر بريدك الإلكتروني المسجل.',
 },
 {
 id: "ar-sec-3",
 q: "هل يمكنني تغيير نوع حسابي من عميل إلى مستقل أو العكس؟",
 a: "في الوقت الحالي يتم التسجيل بأحد النوعين (عميل أو مستقل). إذا رغبت بتبديل نوع الحساب، يمكنك استخدام بريد إلكتروني آخر للتسجيل، أو طلب المساعدة من فريق الدعم الفني لإجراء التعديل.",
 },
 {
 id: "ar-sec-4",
 q: "هل أستطيع حذف حسابي بالكامل من المنصة؟",
 a: "نعم، يمكنك تقديم طلب أو حذف حسابك بشكل نهائي من خلال إعدادات الحساب الخاص بك. عند الإلغاء، سيتم إزالة معلوماتك من الظهور للعامة وفقاً لسياسة الخصوصية الخاصة بنا.",
 },
 ],
 },
 ],
 en: [
 {
 title: "General Questions",
 items: [
 {
 id: "en-gen-1",
 q: "What is WAHAJ?",
 a: "WAHAJ is a modern freelance platform based in the Sultanate of Oman. It’s designed to bridge the gap between clients looking for fast, professional project execution and highly skilled freelancers ready to showcase their talents and deliver results.",
 },
 {
 id: "en-gen-2",
 q: "How does the platform work?",
 a: "The process is simple: A client posts a project outlining their requirements for free. Qualified freelancers discover the project and submit their proposals. The client reviews these bids, selects the freelancer who best fits their needs, and both parties collaborate through to project completion.",
 },
 {
 id: "en-gen-3",
 q: "Is the platform only for Oman?",
 a: "While WAHAJ proudly carries an Omani identity and actively supports local top-tier talents, it is an inclusive platform. We welcome clients and freelance professionals from all over the world to foster a rich, diverse network of expertise.",
 },
 {
 id: "en-gen-4",
 q: "Is registration free?",
 a: "Absolutely. Joining WAHAJ is completely free for both clients and freelancers. There are no fees to create an account, post a project, or build a freelancer profile.",
 },
 ],
 },
 {
 title: "For Clients",
 items: [
 {
 id: "en-cli-1",
 q: "How do I post a project?",
 a: 'Once you log in as a client, simply click the "Post a Project" button. Fill in the details including the title, a clear description, required skills, and your estimated budget. The clearer your instructions, the better quality of proposals you will receive.',
 },
 {
 id: "en-cli-2",
 q: "How do I choose the right freelancer?",
 a: "We recommend carefully reviewing the proposals submitted by freelancers. Take the time to look through their profile, portfolio items, and past reviews. You can also chat with them using our internal messaging system to ensure they fully understand your vision before hiring.",
 },
 {
 id: "en-cli-3",
 q: "Can I negotiate the price?",
 a: "Yes. You can directly negotiate timelines, scope, and budget with any freelancer through our messaging system before officially accepting their proposal.",
 },
 {
 id: "en-cli-4",
 q: "What if I am not satisfied with the work?",
 a: "WAHAJ encourages transparent communication. If the deliverables do not meet your agreed-upon expectations, you should request revisions from the freelancer. If a major dispute arises, the WAHAJ support team can be contacted to help mediate and find a fair resolution.",
 },
 {
 id: "en-cli-5",
 q: "Can I cancel a project?",
 a: "Yes, you can cancel a project safely as long as you haven't yet accepted a freelancer's proposal and initiated work. Once a proposal is accepted and work begins, cancellations must follow our standard Terms and Conditions to protect both parties' time and effort.",
 },
 ],
 },
 {
 title: "For Freelancers",
 items: [
 {
 id: "en-fre-1",
 q: "How do I start as a freelancer?",
 a: 'It’s easy! Register for a Freelancer account, complete your profile with a professional bio, and upload your best work to your portfolio. Once your profile is polished, browse open projects and start submitting your proposals.',
 },
 {
 id: "en-fre-2",
 q: "How do I submit a proposal?",
 a: 'Find a project that aligns with your skills, click "Submit Proposal", and write a tailored message to the client explaining why you are the best fit. Include your proposed rate and the estimated time to complete the work.',
 },
 {
 id: "en-fre-3",
 q: "Can I apply to multiple projects?",
 a: "Yes, there is no limit to the number of projects you can apply to. However, we highly suggest only applying to jobs you have the time and capability to deliver with excellent quality.",
 },
 {
 id: "en-fre-4",
 q: "How can I increase my chances of getting hired?",
 a: "A complete, robust profile is your best tool. Ensure your portfolio shows off your best work. More importantly, avoid generic copy-pasted proposals—write specific, thoughtful messages that directly address the client’s project requirements.",
 },
 {
 id: "en-fre-5",
 q: "Can I work with multiple clients?",
 a: "Definitely! As an independent freelancer, you are your own boss. You can juggle multiple clients simultaneously, provided you consistently meet your deadlines and deliver exceptional work.",
 },
 ],
 },
 {
 title: "Payments & Trust",
 items: [
 {
 id: "en-pay-1",
 q: "How do payments work?",
 a: "At WAHAJ, we are building a seamless payment gateway. Project terms and amounts are agreed upon on the platform. Once the integrated payment system is live, funds will be securely held in escrow and released to you upon the client's approval of the finished work.",
 },
 {
 id: "en-pay-2",
 q: "Is payment secure?",
 a: "Yes, securing your financial transactions is paramount. We rely on industry-standard encryption algorithms and trusted payment providers to guarantee the safety of your funds and data.",
 },
 {
 id: "en-pay-3",
 q: "Does the platform take a commission?",
 a: "Yes. To maintain world-class platform support, hosting, and continuous feature development, WAHAJ applies a small, highly competitive service fee on completed projects (detailed fee structures will be outlined during the payment process).",
 },
 {
 id: "en-pay-4",
 q: "Can users deal outside the platform?",
 a: "We strictly prohibit moving project communications and payments outside of WAHAJ. Dealing externally strips you of platform protection against fraud, non-payment, or scope creep. The platform cannot guarantee or mediate any disputes for work arranged externally.",
 },
 ],
 },
 {
 title: "Account & Security",
 items: [
 {
 id: "en-sec-1",
 q: "Is my data safe?",
 a: "Yes, your data security is heavily prioritized. We utilize modern encryption practices and secure servers. WAHAJ will never sell your personal contact information or data to third-party marketers.",
 },
 {
 id: "en-sec-2",
 q: "What if I forget my password?",
 a: 'Click the "Forgot Password" link on the login screen. You will be prompted to enter your registered email address, where you will receive simple instructions on how to reset your password securely.',
 },
 {
 id: "en-sec-3",
 q: "Can I change my account type?",
 a: "Currently, accounts are strictly categorized as either Client or Freelancer upon sign-up. To switch roles, you can register a new account with a different email address, or kindly reach out to our support team for a manual adjustment.",
 },
 {
 id: "en-sec-4",
 q: "Can I delete my account?",
 a: "Yes. If you decide to leave WAHAJ, you can permanently delete your account and associated personal data through your profile settings, in accordance with our Privacy Policy.",
 },
 ],
 },
 ],
 };

 const currentData = isRTL ? faqData.ar : faqData.en;

 return (
 <>
 <Navbar />
 <main
 className="section-grid relative min-h-screen pt-32 pb-24 px-6"
 dir={isRTL ? "rtl" : "ltr"}
 >
 <div className="orb orb-primary w-[300px] h-[300px] top-[10%] right-[20%] opacity-40" />
 <div className="orb orb-soft w-[300px] h-[300px] bottom-[10%] left-[10%] opacity-20" />
 
 <div className="max-w-4xl mx-auto relative z-10">
 <Link
 href="/"
 className="inline-flex items-center gap-2 text-theme-muted hover:text-[var(--wahaj-primary)] transition mb-8 text-sm"
 >
 {isRTL ? <MoveRight size={16} /> : <MoveLeft size={16} />}
 {t("العودة للرئيسية", "Back to Home")}
 </Link>

 <div className="glass glow-box rounded-[30px] p-8 md:p-12 border border-theme-border">
 <h1 className="text-3xl md:text-5xl font-black text-glow text-theme-text mb-4 text-center">
 {t("الأسئلة الشائعة", "Frequently Asked Questions")}
 </h1>
 <p className="text-theme-muted text-center mb-10 text-sm md:text-base max-w-2xl mx-auto">
 {t(
 "اكتشف كيف يمكنك الاستفادة القصوى من وهج كعميل أو مستقل.",
 "Discover how you can make the most out of WAHAJ as a client or freelancer."
 )}
 </p>

 {/* Category Tabs */}
 <div className="flex flex-wrap justify-center gap-2 mb-10 border-b border-theme-border pb-6">
 {currentData.map((category, index) => (
 <button
 key={index}
 onClick={() => setOpenCategory(index)}
 className={`px-4 py-2 rounded-xl text-sm md:text-base font-semibold transition-all duration-300 ${
 openCategory === index
 ? "bg-[var(--wahaj-primary)] text-theme-text shadow-[0_0_15px_rgba(255,153,47,0.4)]"
 : "bg-theme-card text-theme-muted hover:bg-theme-card hover:text-theme-text"
 }`}
 >
 {category.title}
 </button>
 ))}
 </div>

 {/* Accordion Questions */}
 <div className="space-y-4 min-h-[400px]">
 {currentData[openCategory].items.map((item) => (
 <div
 key={item.id}
 className="rounded-2xl border border-theme-border bg-theme-card overflow-hidden transition-all duration-300"
 >
 <button
 onClick={() => toggleQuestion(item.id)}
 className="w-full text-left flex justify-between items-center p-5 md:p-6 hover:bg-theme-card transition-colors focus:outline-none"
 dir={isRTL ? "rtl" : "ltr"}
 >
 <span className="font-bold text-theme-text md:text-lg pr-4 rtl:pl-4 rtl:pr-0">
 {item.q}
 </span>
 <span
 className={`text-[var(--wahaj-primary)] transition-transform duration-300 ${
 openQuestionId === item.id ? "rotate-180" : ""
 }`}
 >
 <ChevronDown size={20} />
 </span>
 </button>

 <AnimatePresence>
 {openQuestionId === item.id && (
 <motion.div
 initial={{ opacity: 0, height: 0 }}
 animate={{ opacity: 1, height: "auto" }}
 exit={{ opacity: 0, height: 0 }}
 transition={{ duration: 0.3 }}
 >
 <div className="p-5 md:p-6 pt-0 text-theme-muted leading-relaxed text-sm md:text-base border-t border-theme-border">
 {item.a}
 </div>
 </motion.div>
 )}
 </AnimatePresence>
 </div>
 ))}
 </div>
 </div>
 </div>
 </main>
 </>
 );
}
