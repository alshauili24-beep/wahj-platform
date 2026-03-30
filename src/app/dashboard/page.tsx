import { auth } from "@/auth";
import { redirect } from "next/navigation";

export default async function DashboardRoot() {
 const session = await auth();

 if (!session?.user) {
 redirect("/login");
 }

 const role = session.user.role;

 if (role === "ADMIN") {
 redirect("/admin");
 }

 if (role === "CLIENT") {
 redirect("/dashboard/client");
 }

 if (role === "FREELANCER") {
 redirect("/dashboard/freelancer");
 }

 // لو كانت الجلسة موجودة لكن الدور لم يُقرأ بشكل صحيح
 // لا ترجعه للوغن مباشرة، وده لصفحة مناسبة أو اعرض fallback آمن
 redirect("/login?error=role");
}