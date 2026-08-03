import { useEffect } from "react";
import { useSelector } from "react-redux";

const useTheme = () => {
  const mode = useSelector((state) => state.theme.theme);

  

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

    const applyTheme = () => {
      const html = document.documentElement;

      if (mode === "dark" || (mode === "system" && mediaQuery.matches)) {
        html.classList.add("dark");
      } else {
        html.classList.remove("dark");
      }
    };

    applyTheme();

    if (mode === "system") {
      mediaQuery.addEventListener("change", applyTheme);
    }

    return () => {
      mediaQuery.removeEventListener("change", applyTheme);
    };
  }, [mode]);
};


export {useTheme}