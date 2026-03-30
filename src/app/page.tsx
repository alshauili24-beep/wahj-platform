"use client";

import Navbar from "@/components/Navbar";
import ServicesSolar from "@/components/ServicesSolar";
import RequestService from "@/components/RequestService";
import HowItWorks from "@/components/HowItWorks";
import Contact from "@/components/Contact";
import { useLang } from "@/components/LanguageProvider";
import Image from "next/image";

import { Instagram, Twitter, Youtube } from "lucide-react";
import { motion } from "framer-motion";

export default function Home() {
 const { t } = useLang();

 return (
 <>
 <Navbar />

 <main className="min-h-screen w-full">
 {/* HERO */}
 <section
 id="home"
 className="section-grid relative min-h-[92vh] flex items-center pt-4 pb-14 md:pt-8 md:pb-20"
 >
 {/* background glows */}
 <div className="orb orb-primary w-[320px] h-[320px] top-[12%] right-[8%] opacity-60" />
 <div className="orb orb-primary w-[420px] h-[420px] bottom-[10%] left-[8%] opacity-35" />
 <div className="orb orb-soft w-[300px] h-[300px] top-[32%] left-[28%] opacity-30" />

 <div className="max-w-7xl mx-auto px-6 w-full grid lg:grid-cols-2 gap-12 items-center">
 {/* Right Content */}
 <motion.div
 initial={{ opacity: 0, y: 18 }}
 animate={{ opacity: 1, y: 0 }}
 transition={{ duration: 0.65 }}
 className="text-right order-2 lg:order-1"
 >
 <span className="hero-badge glass inline-flex items-center gap-2 text-theme-muted border border-theme-border">
 {t(
 "منصة عمانية تربط العملاء بالمستقلين",
 "An Omani platform connecting clients with freelancers"
 )}
 </span>

 <h1 className="mt-5 text-4xl sm:text-5xl xl:text-6xl font-black leading-[1.15] text-glow">
 {t("وهج يربط فكرتك", "WAHAJ connects your idea")}
 <br />
 <span className="text-[var(--wahaj-primary)]">
 {t("بالشخص المناسب لتنفيذها", "with the right person to build it")}
 </span>
 </h1>

 <p className="mt-5 text-sm sm:text-base md:text-lg text-theme-muted leading-8 max-w-2xl mr-auto">
 {t(
 "سواء كنت عميلاً تبحث عن تنفيذ سريع واحترافي، أو مستقلاً عمانيًا يريد فرصًا حقيقية، وهج يصنع نقطة الالتقاء بينكما بهوية حديثة وتجربة واضحة.",
 "Whether you are a client looking for fast professional execution, or a freelancer seeking real opportunities, WAHAJ creates the right meeting point with a modern identity and a clear experience."
 )}
 </p>

 <div className="mt-8 flex flex-wrap gap-3 justify-end">
 <a href="#request" className="btn-primary">
 {t("ابدأ مشروعك", "Start Your Project")}
 </a>

 <a href="#services" className="btn-secondary">
 {t("استكشف المستقلين", "Explore Freelancers")}
 </a>
 </div>

 <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-4">
 <div className="glass glow-box hero-stat text-center hover-lift">
 <div className="text-3xl font-black text-[var(--wahaj-primary)]">+150</div>
 <div className="mt-2 text-sm text-theme-muted">
 {t("طلب خدمة", "Service Requests")}
 </div>
 </div>

 <div className="glass glow-box hero-stat text-center hover-lift">
 <div className="text-3xl font-black text-[var(--wahaj-primary)]">+60</div>
 <div className="mt-2 text-sm text-theme-muted">
 {t("مستقل عماني", "Omani Freelancers")}
 </div>
 </div>

 <div className="glass glow-box hero-stat text-center hover-lift">
 <div className="text-3xl font-black text-[var(--wahaj-primary)]">24/7</div>
 <div className="mt-2 text-sm text-theme-muted">
 {t("استقبال الطلبات", "Receiving Requests")}
 </div>
 </div>

 <div className="glass glow-box hero-stat text-center hover-lift">
 <div className="text-3xl font-black text-[var(--wahaj-primary)]">95%</div>
 <div className="mt-2 text-sm text-theme-muted">
 {t("رضا مبدئي", "Initial Satisfaction")}
 </div>
 </div>
 </div>
 </motion.div>

 {/* Left Logo / Visual */}
 <motion.div
 initial={{ opacity: 0, scale: 0.96 }}
 animate={{ opacity: 1, scale: 1 }}
 transition={{ duration: 0.75, delay: 0.1 }}
 className="relative order-1 lg:order-2 min-h-[360px] sm:min-h-[440px] flex items-center justify-center"
 >
 <div className="logo-halo logo-pulse" />
 <div className="ring ring-1" />
 <div className="ring ring-2" />
 <div className="ring ring-3 spin-slow opacity-70" />

 {/* floating cards */}
 <div className="hero-floating-card glass glow-box float-slow top-[8%] right-[4%] sm:right-[10%]">
 <span className="hero-floating-label">
 {t("للعملاء", "For Clients")}
 </span>
 <div className="hero-floating-text">
 {t("انشر طلبك ووصل للأفضل", "Post your request and reach the best")}
 </div>
 </div>

 <div className="hero-floating-card glass glow-box float-reverse bottom-[8%] left-[4%] sm:left-[10%]">
 <span className="hero-floating-label">
 {t("للمستقلين", "For Freelancers")}
 </span>
 <div className="hero-floating-text">
 {t("فرص محلية وهوية عمانية", "Local opportunities with an Omani identity")}
 </div>
 </div>

 {/* logo */}
 <div className="relative z-10 w-[210px] h-[210px] sm:w-[280px] sm:h-[280px] md:w-[320px] md:h-[320px] flex items-center justify-center">
 <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(255,153,47,.22),rgba(255,153,47,.04),transparent_72%)] blur-xl" />
 <Image
 src="/logo.png"
 alt="WAHAJ / SHAAL logo"
 fill
 priority
 className="object-contain drop-shadow-[0_20px_50px_rgba(255,153,47,.45)]"
 />
 </div>
 </motion.div>
 </div>
 </section>

 {/* WHY */}
 <section id="why" className="py-14 md:py-24">
 <div className="max-w-7xl mx-auto px-6">
 <div className="text-right">
 <h2 className="text-3xl md:text-4xl font-black text-glow">
 {t("ليش وهج؟", "Why WAHAJ?")}
 </h2>
 <p className="mt-3 text-theme-muted max-w-2xl mr-auto leading-8">
 {t(
 "لأن وهج لا يقدم مجرد منصة، بل يقدم تجربة أوضح وهوية أقوى وانطباعًا بصريًا يليق بالخدمة والمستخدم.",
 "Because WAHAJ does not offer just a platform, but a clearer experience, a stronger identity, and a visual presence that fits both service and user."
 )}
 </p>
 </div>

 <div className="mt-10 grid md:grid-cols-3 gap-6 text-right">
 <div className="glass glow-box rounded-[28px] p-6 hover-lift">
 <div className="text-xl font-bold text-theme-text">
 {t("تجربة أوضح", "Clearer Experience")}
 </div>
 <p className="mt-3 text-theme-muted leading-7 text-sm">
 {t(
 "واجهة حديثة ومنظمة تجعل العميل والمستقل يعرفان الخطوات بسهولة من أول زيارة.",
 "A modern organized interface that helps both client and freelancer understand the flow from the first visit."
 )}
 </p>
 </div>

 <div className="glass glow-box rounded-[28px] p-6 hover-lift">
 <div className="text-xl font-bold text-theme-text">
 {t("ثقة وهوية", "Trust & Identity")}
 </div>
 <p className="mt-3 text-theme-muted leading-7 text-sm">
 {t(
 "هوية بصرية متماسكة تعطي المنصة حضورًا احترافيًا أقوى وتبني الثقة بسرعة.",
 "A consistent visual identity gives the platform stronger presence and builds trust faster."
 )}
 </p>
 </div>

 <div className="glass glow-box rounded-[28px] p-6 hover-lift">
 <div className="text-xl font-bold text-theme-text">
 {t("مرونة وتوسع", "Flexible & Scalable")}
 </div>
 <p className="mt-3 text-theme-muted leading-7 text-sm">
 {t(
 "يمكنك الحفاظ على منطق المنصة الحالي بالكامل مع تحديث الشكل فقط دون إعادة بناء المشروع.",
 "You can keep the existing platform logic completely while refreshing the look without rebuilding the project."
 )}
 </p>
 </div>
 </div>
 </div>
 </section>

 {/* SERVICES */}
 <section id="services" className="py-12 md:py-20">
 <div className="max-w-7xl mx-auto px-6">
 <ServicesSolar />
 <RequestService />
 </div>
 </section>

 {/* HOW */}
 <HowItWorks />

 {/* CONTACT */}
 <Contact />



 {/* FOOTER */}
 <footer className="footer-soft py-10 md:py-12 mt-8">
 <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
 <div className="flex items-center gap-4 order-2 md:order-1">
 <div className="relative w-10 h-10 rounded-2xl overflow-hidden glass border border-theme-border">
 <Image
 src="/logo.png"
 alt="WAHAJ"
 fill
 className="object-contain p-1.5"
 />
 </div>
 <span className="text-sm text-theme-muted">{t("عُمان", "Oman")}</span>
 </div>

 <div className="flex items-center gap-6 order-1 md:order-2">
 <a
 href="https://www.instagram.com/shaalss.om?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw=="
 target="_blank"
 rel="noopener noreferrer"
 className="text-theme-muted hover:text-[var(--wahaj-primary)] transition transform hover:scale-110"
 >
 <Instagram className="w-5 h-5 md:w-6 md:h-6" />
 </a>

 <a
 href="https://x.com/shalmarkting"
 target="_blank"
 rel="noopener noreferrer"
 className="text-theme-muted hover:text-[var(--wahaj-primary)] transition transform hover:scale-110"
 >
 <Twitter className="w-5 h-5 md:w-6 md:h-6" />
 </a>

 <a
 href="https://youtube.com/channel/UChb_lqab2QNFyNmMtSowcKA?si=itcoFAk9JjK0iq3j"
 target="_blank"
 rel="noopener noreferrer"
 className="text-theme-muted hover:text-[var(--wahaj-primary)] transition transform hover:scale-110"
 >
 <Youtube className="w-5 h-5 md:w-6 md:h-6" />
 </a>
 </div>

 <div className="flex flex-col gap-2 text-xs md:text-sm text-theme-muted order-3 text-center md:text-right">
 <span>WAHAJ Platform {new Date().getFullYear()} ©</span>
 <div className="flex flex-wrap items-center justify-center md:justify-end gap-3 md:gap-4 mt-2">
 <a href="/faq" className="hover:text-[var(--wahaj-primary)] transition">{t("الأسئلة الشائعة", "FAQ")}</a>
 <a href="/privacy" className="hover:text-[var(--wahaj-primary)] transition">{t("سياسة الخصوصية", "Privacy Policy")}</a>
 <a href="/terms" className="hover:text-[var(--wahaj-primary)] transition">{t("الشروط والأحكام", "Terms & Conditions")}</a>
 </div>
 </div>
 </div>
 </footer>
 </main>
 </>
 );
}