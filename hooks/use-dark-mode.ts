"use client";

import { useState, useEffect } from "react";

export function useDarkMode() {
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const savedTheme = localStorage.getItem("darkMode");
      if (savedTheme === "true") {
        setIsDarkMode(true);
      }

      // Listen for storage changes and custom events
      const handleStorageChange = (e: StorageEvent) => {
        if (e.key === "darkMode") {
          setIsDarkMode(e.newValue === "true");
        }
      };

      const handleDarkModeChange = () => {
        const savedTheme = localStorage.getItem("darkMode");
        setIsDarkMode(savedTheme === "true");
      };

      window.addEventListener("storage", handleStorageChange);
      window.addEventListener("darkModeChange", handleDarkModeChange);

      return () => {
        window.removeEventListener("storage", handleStorageChange);
        window.removeEventListener("darkModeChange", handleDarkModeChange);
      };
    }
  }, []);

  return isDarkMode;
}

