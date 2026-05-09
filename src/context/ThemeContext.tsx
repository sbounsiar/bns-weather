import { createContext, useEffect } from "react";
import useLocalStorage from "../hooks/useLocalStorage";

type ThemeContextType = {
  darkMode: boolean;
  toggleTheme: () => void;
};

// Initialize context with null, will be provided by ThemeProvider
const ThemeContext = createContext<ThemeContextType | null>(null);

export const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
  const [darkMode, setDarkMode] = useLocalStorage<boolean>("darkMode", false);

  // Sync state to the DOM
  useEffect(() => {
    const root = window.document.documentElement;
    if (darkMode) {
      root.setAttribute("data-theme", "dark");
    } else {
      root.removeAttribute("data-theme");
    }
  }, [darkMode]);

  // Toggle between dark and light mode
  const toggleTheme = () => {
    setDarkMode((prev) => !prev);
  };

  return (
    <ThemeContext.Provider value={{ darkMode, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export default ThemeContext;
