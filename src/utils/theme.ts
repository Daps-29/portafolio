export type Theme = "light" | "dark";

export class ThemeManager {
  private static readonly STORAGE_KEY = "theme";
  private static readonly DARK_CLASS = "dark";

  static getTheme(): Theme {
    if (typeof window === "undefined") return "light";

    const stored = localStorage.getItem(this.STORAGE_KEY) as Theme | null;
    if (stored) return stored;

    return window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  }

  static applyTheme(theme: Theme): void {
    if (typeof document === "undefined") return;

    if (theme === "dark") {
      document.documentElement.classList.add(this.DARK_CLASS);
    } else {
      document.documentElement.classList.remove(this.DARK_CLASS);
    }

    localStorage.setItem(this.STORAGE_KEY, theme);
  }

  static toggleTheme(): Theme {
    const currentTheme = this.getTheme();
    const newTheme: Theme = currentTheme === "dark" ? "light" : "dark";
    this.applyTheme(newTheme);
    return newTheme;
  }

  static init(): void {
    const theme = this.getTheme();
    this.applyTheme(theme);

    if (typeof window !== "undefined") {
      window
        .matchMedia("(prefers-color-scheme: dark)")
        .addEventListener("change", (e) => {
          if (!localStorage.getItem(this.STORAGE_KEY)) {
            this.applyTheme(e.matches ? "dark" : "light");
          }
        });
    }
  }
}
