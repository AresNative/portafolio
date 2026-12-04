import { useEffect, useState } from "react";

type Theme = "light" | "dark";

const read = (): Theme =>
  document.documentElement.getAttribute("data-theme") === "dark"
    ? "dark"
    : "light";

/** Devuelve el tema activo y se actualiza cuando el switch cambia `data-theme` en <html>. */
export const useCurrentTheme = (): Theme => {
  const [theme, setTheme] = useState<Theme>(read);

  useEffect(() => {
    const observer = new MutationObserver(() => setTheme(read()));
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });
    return () => observer.disconnect();
  }, []);

  return theme;
};
