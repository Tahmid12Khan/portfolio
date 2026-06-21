import {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { accent } from "../config";

export type Theme = "dark" | "light";

interface ThemeContextValue {
  theme: Theme;
  toggleTheme: () => void;
}

export const ThemeContext = createContext<ThemeContextValue>({
  theme: "dark",
  toggleTheme: () => {},
});

function readInitialTheme(): Theme {
  const attr = document.documentElement.getAttribute("data-theme");
  return attr === "light" ? "light" : "dark";
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  // The inline boot script in index.html already set data-theme before paint;
  // mirror it into state so React and the DOM agree from the first render.
  const [theme, setTheme] = useState<Theme>(readInitialTheme);

  // Apply the configured accent to CSS custom properties once (overrides the
  // Cyan default baked into tokens.css). Single knob for accent recolour.
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty("--ac", accent.css);
    root.style.setProperty("--ac-soft", accent.soft);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem("theme", theme);
    } catch {
      /* storage may be unavailable (private mode); non-fatal */
    }
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((t) => (t === "dark" ? "light" : "dark"));
  }, []);

  const value = useMemo(() => ({ theme, toggleTheme }), [theme, toggleTheme]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}
