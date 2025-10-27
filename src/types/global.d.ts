// Declaración de tipos globales
declare global {
  interface Window {
    ThemeManager?: {
      toggleTheme: () => void;
      init: () => void;
    };
  }
}

export {};
