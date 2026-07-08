import React, { createContext, useState } from "react";

export const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  const [tema, setTema] = useState("claro");

  const alternarTema = () => {
    setTema(tema === "claro" ? "oscuro" : "claro");
  };

  return (
    <ThemeContext.Provider
      value={{
        tema,
        alternarTema,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}