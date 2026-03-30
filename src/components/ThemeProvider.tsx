"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

type Theme = "light" | "dark";

type ThemeCtxType = {
 theme: Theme;
 toggleTheme: () => void;
};

const ThemeCtx = createContext<ThemeCtxType | null>(null);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
 const [theme, setThemeState] = useState<Theme>("dark");
 const [mounted, setMounted] = useState(false);

 // Initialize theme from localStorage or default to dark
 useEffect(() => {
 setMounted(true);
 const saved = localStorage.getItem("shaal_theme") as Theme;
 if (saved === "light" || saved === "dark") {
 setThemeState(saved);
 if (saved === "dark") {
 document.documentElement.classList.add("dark");
 } else {
 document.documentElement.classList.remove("dark");
 }
 } else {
 // default is dark in this project
 document.documentElement.classList.add("dark");
 setThemeState("dark");
 }
 }, []);

 const toggleTheme = () => {
 setThemeState((prev) => {
 const next = prev === "dark" ? "light" : "dark";
 localStorage.setItem("shaal_theme", next);
 if (next === "dark") {
 document.documentElement.classList.add("dark");
 } else {
 document.documentElement.classList.remove("dark");
 }
 return next;
 });
 };

 // Prevent hydration mismatch by rendering a hidden placeholder or continuing
 // Since we use the Script component or HTML injection in Layout for flicker prevention,
 // we just return the provider directly.

 return (
 <ThemeCtx.Provider value={{ theme, toggleTheme }}>
 {children}
 </ThemeCtx.Provider>
 );
}

export function useTheme() {
 const ctx = useContext(ThemeCtx);
 if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
 return ctx;
}
