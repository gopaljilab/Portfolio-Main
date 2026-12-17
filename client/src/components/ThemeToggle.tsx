import { useEffect, useLayoutEffect, useState } from "react";
import { Sun, Moon } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ThemeToggle() {
  // The boot script has already applied the saved preference before first paint.
  const [dark, setDark] = useState(() => document.documentElement.classList.contains("dark"));

  useLayoutEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    document.querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", dark ? "#1D211F" : "#F7F2E9");
  }, [dark]);

  useEffect(() => {
    const syncTheme = (event: StorageEvent) => {
      if (event.key === "theme" || event.key === null) setDark(event.newValue === "dark");
    };
    window.addEventListener("storage", syncTheme);
    return () => window.removeEventListener("storage", syncTheme);
  }, []);

  function toggleTheme() {
    setDark(!dark);
    try {
      localStorage.setItem("theme", dark ? "light" : "dark");
    } catch {
      // Storage may be blocked. The current page still supports both themes.
    }
  }

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={toggleTheme}
      data-cursor="Lights"
      aria-label={dark ? "Switch to Nordic Paper light mode" : "Switch to Nordic Night dark mode"}
      className="rounded-full border-foreground/25 text-foreground hover:text-primary hover:bg-primary/10 min-w-[44px] min-h-[44px] transition-colors"
    >
      {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
    </Button>
  );
}
