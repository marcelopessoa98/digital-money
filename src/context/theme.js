"use client";

import React from "react";

const ThemeContext = React.createContext();

export default function ThemeProvider({ children }) {
  const [theme, setTheme] = React.useState("light");

  function toggleTheme() {
    setTheme((prevTheme) => (prevTheme === "light" ? "dark" : "light"));
  }
  return (
    <ThemeContext.Provider value={{ theme, setTheme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export { ThemeContext };
