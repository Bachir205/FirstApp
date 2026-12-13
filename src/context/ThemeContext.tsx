import { createContext, useContext, useState, type ReactNode } from "react";

const lightColors = {
  background: "#ffffff",
  surface: "#f4f4f4",
  card: "#ffffff",
  text: "#111827",
  muted: "#666666",
  border: "#e5e5e5",
  inputBorder: "#cccccc",
  primary: "#1a5276",
  primaryText: "#ffffff",
  accent: "#f39c12",
  accentText: "#b9770e",
  danger: "#a12622",
  bubbleOther: "#ffffff",
  bubbleOtherText: "#111827",
} as const;

const darkColors = {
  background: "#111827",
  surface: "#1f2937",
  card: "#1f2937",
  text: "#f9fafb",
  muted: "#9ca3af",
  border: "#374151",
  inputBorder: "#4b5563",
  primary: "#2e86c1",
  primaryText: "#ffffff",
  accent: "#f5b041",
  accentText: "#f8c471",
  danger: "#f87171",
  bubbleOther: "#374151",
  bubbleOtherText: "#f9fafb",
} as const;

export type ThemeColors = {
  [K in keyof typeof lightColors]: string;
};

type ThemeValue = {
  isDark: boolean;
  setIsDark: (value: boolean) => void;
  toggleTheme: () => void;
  colors: ThemeColors;
};

const ThemeContext = createContext<ThemeValue | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [isDark, setIsDark] = useState(false);
  const colors: ThemeColors = isDark ? darkColors : lightColors;

  function toggleTheme() {
    setIsDark((current) => !current);
  }

  return (
    <ThemeContext.Provider value={{ isDark, setIsDark, toggleTheme, colors }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const value = useContext(ThemeContext);

  if (!value) {
    throw new Error("useTheme must be used inside ThemeProvider");
  }

  return value;
}
