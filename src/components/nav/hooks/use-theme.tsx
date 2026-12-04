import { useEffect, useState } from "react";
import type { ChangeEvent as ReactChangeEvent } from "react";

type ChangeEvent = ReactChangeEvent<HTMLInputElement>;
type Theme = "light" | "dark";
type useThemeReturn = [Theme, (e: ChangeEvent) => void];

// 1) localStorage  2) preferencia del sistema  3) tema inicial recibido
const getInitialTheme = (fallback: Theme): Theme => {
    try {
        const stored = localStorage.getItem("theme");
        if (stored === "light" || stored === "dark") return stored;
    } catch { /* localStorage no disponible */ }

    if (window.matchMedia?.("(prefers-color-scheme: dark)").matches) return "dark";
    return fallback;
};

export const useTheme = (initialTheme: Theme): useThemeReturn => {
    const [theme, setTheme] = useState<Theme>(() => getInitialTheme(initialTheme));

    const handleChange = (e: ChangeEvent) => {
        const newTheme: Theme = e.target.checked ? "dark" : "light";
        setTheme(newTheme);
        try { localStorage.setItem("theme", newTheme); } catch { /* ignore */ }
    };

    useEffect(() => {
        // En <html> (no en <body>) para que Tailwind `dark:` también funcione en el propio body
        const root = document.documentElement;
        root.setAttribute("data-theme", theme);
        root.style.colorScheme = theme;
    }, [theme]);

    return [theme, handleChange];
};