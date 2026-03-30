import type { NextAuthConfig } from "next-auth";

export const authConfig = {
 pages: {
 signIn: "/login",
 },
 
 session: {
 strategy: "jwt",
 maxAge: 30 * 24 * 60 * 60, // 30 Days
 },

 callbacks: {
 authorized({ auth, request: { nextUrl } }) {
 const isLoggedIn = !!auth?.user;
 const isOnDashboard = nextUrl.pathname.startsWith("/dashboard");
 const isOnAdmin = nextUrl.pathname.startsWith("/admin");

 if (isOnDashboard) {
 return isLoggedIn;
 }

 if (isOnAdmin) {
 if (!isLoggedIn) return false;
 return auth?.user?.role === "ADMIN";
 }

 return true;
 },

 async jwt({ token, user, trigger, session }) {
 if (user) {
 token.id = user.id;
 token.role = user.role;
 token.bio = user.bio;
 token.phone = user.phone;
 token.name = user.name;
 token.email = user.email;
 
 // Custom Expiry for "Remember Me"
 // @ts-ignore
 if (user.remember === false) {
 // If not remembering, set token to expire in 24 hours. NextAuth overrides the cookie Set-Cookie to match.
 token.exp = Math.floor(Date.now() / 1000) + 24 * 60 * 60;
 }
 }

 if (trigger === "update" && session?.user) {
 token.role = session.user.role;
 token.bio = session.user.bio;
 token.phone = session.user.phone;
 }

 return token;
 },

 async session({ session, token }) {
 if (session.user) {
 session.user.id = (token.id as string) || token.sub || "";
 session.user.role = token.role as "CLIENT" | "FREELANCER" | "ADMIN";
 session.user.bio = token.bio as string | undefined;
 session.user.phone = token.phone as string | undefined;
 session.user.name = (token.name as string) || session.user.name;
 session.user.email = (token.email as string) || session.user.email;
 }

 return session;
 },
 },

 providers: [],
} satisfies NextAuthConfig;