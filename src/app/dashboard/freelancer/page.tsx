import { auth } from "@/auth";
import Link from "next/link";
import { Briefcase, Search, Star, CheckCircle, Sparkles } from "lucide-react";

export default async function FreelancerDashboard() {
 const session = await auth();
 const user = session?.user;

 return (
 <div className="space-y-6">
 <div className="glass glow-box rounded-[30px] border border-theme-border p-6 md:p-8 flex items-start justify-between gap-6 flex-wrap">
 <div>
 <div className="inline-flex items-center gap-2 hero-badge glass border border-theme-border text-theme-muted">
 <Sparkles className="w-4 h-4 text-[var(--wahaj-primary)]" />
 Freelancer Dashboard
 </div>

 <h1 className="text-3xl md:text-4xl font-black mt-4 text-glow">
 Welcome, {user?.name || "Freelancer"}
 </h1>

 <p className="mt-3 text-theme-muted max-w-2xl leading-8">
 Find suitable jobs, manage your tasks, and present your work with a modern WAHAJ look.
 </p>
 </div>

 <div className="flex flex-wrap gap-3">
 <Link href="/dashboard/freelancer/portfolio" className="btn-secondary">
 My Portfolio
 </Link>

 <Link href="/dashboard/freelancer/jobs" className="btn-primary">
 Find Work
 </Link>
 </div>
 </div>

 <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4">
 <StatCard number="+27" label="Available Opportunities" />
 <StatCard number="04" label="Active Tasks" />
 <StatCard number="12" label="Submitted Proposals" />
 <StatCard number="4.9" label="Rating" />
 </div>

 <div className="grid lg:grid-cols-3 gap-5">
 <FeatureCard
 title="Opportunities"
 text="Browse matching work opportunities and apply with your offer."
 icon={<Search className="w-5 h-5" />}
 />

 <FeatureCard
 title="Tasks"
 text="Track your current assignments and keep delivery organized."
 icon={<CheckCircle className="w-5 h-5" />}
 />

 <FeatureCard
 title="Portfolio"
 text="Show your best work professionally to increase trust and conversion."
 icon={<Briefcase className="w-5 h-5" />}
 />
 </div>

 <div className="glass glow-box rounded-[28px] border border-theme-border p-6">
 <div className="flex items-center gap-3">
 <div className="w-11 h-11 rounded-2xl flex items-center justify-center bg-[rgba(255,153,47,.14)] border border-[rgba(255,180,92,.24)] text-[var(--wahaj-primary)]">
 <Star className="w-5 h-5" />
 </div>
 <div>
 <h2 className="text-xl font-bold">Professional Presence</h2>
 <p className="text-theme-muted text-sm mt-1">
 Keep your profile complete and polished to attract more clients.
 </p>
 </div>
 </div>
 </div>
 </div>
 );
}

function StatCard({ number, label }: { number: string; label: string }) {
 return (
 <div className="glass glow-box rounded-[24px] border border-theme-border p-5 text-center hover-lift">
 <div className="text-3xl font-black text-[var(--wahaj-primary)]">{number}</div>
 <div className="mt-2 text-sm text-theme-muted">{label}</div>
 </div>
 );
}

function FeatureCard({
 title,
 text,
 icon,
}: {
 title: string;
 text: string;
 icon: React.ReactNode;
}) {
 return (
 <div className="glass glow-box rounded-[28px] border border-theme-border p-6 hover-lift">
 <div className="w-11 h-11 rounded-2xl flex items-center justify-center bg-[rgba(255,153,47,.14)] border border-[rgba(255,180,92,.24)] text-[var(--wahaj-primary)]">
 {icon}
 </div>
 <h3 className="mt-4 text-xl font-bold">{title}</h3>
 <p className="mt-3 text-theme-muted text-sm leading-7">{text}</p>
 </div>
 );
}