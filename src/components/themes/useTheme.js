import { useState, useEffect } from "react";

// Custom hook: husker lyst eller mørkt tema i localStorage
function useTheme() {
  const [theme, setTheme] = useState(
    () => localStorage.getItem("theme") || "light",
  );
  //   Gemmer tema, hver gang det skifter
  useEffect(() => {
    localStorage.setItem("theme", theme);
  }, [theme]);

  // Skifter mellem lyst og mørkt
  function toggleTheme() {
    setTheme(theme === "light" ? "dark" : "light");
  }
  return { theme, toggleTheme };
}

export default useTheme;
