import { useState } from "react";
import { lightTheme, darkTheme } from "../theme";
import { ThemeContext } from "./useTheme";

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState("light");

  const toggleTheme = () => setTheme((prev) => (prev === "light" ? "dark" : "light"));
  const currentTheme = theme === "light" ? lightTheme : darkTheme;

  return (
    <ThemeContext.Provider value={{ theme, currentTheme, toggleTheme }}>
      <div data-theme={theme}
        style={{
          backgroundColor: currentTheme.background,
          color: currentTheme.textPrimary,
          transition: "background-color 0.5s ease, color 0.5s ease",
        }}
      >
        {children}
      </div>
    </ThemeContext.Provider>
  );
};
