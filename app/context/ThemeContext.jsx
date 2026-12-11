"use client";
import { createContext, useState } from "react";

export const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState("light");

  const colors =
    theme === "dark"
      ? "min-h-screen bg-black text-white"
      : "min-h-screen bg-white text-black";

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      <div className={colors}>{children}</div>
    </ThemeContext.Provider>
  );
}