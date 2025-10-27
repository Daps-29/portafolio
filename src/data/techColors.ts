// Mapa de colores oficiales de tecnologías
export const techColors: Record<
  string,
  { bg: string; text: string; border: string; hover: string }
> = {
  // Frontend Frameworks
  React: {
    bg: "bg-blue-50 dark:bg-blue-950/30",
    text: "text-blue-600 dark:text-blue-400",
    border: "border-blue-300 dark:border-blue-800",
    hover: "hover:bg-blue-100 dark:hover:bg-blue-950/50",
  },
  "Vue.js": {
    bg: "bg-emerald-50 dark:bg-emerald-950/30",
    text: "text-emerald-600 dark:text-emerald-400",
    border: "border-emerald-300 dark:border-emerald-800",
    hover: "hover:bg-emerald-100 dark:hover:bg-emerald-950/50",
  },
  Angular: {
    bg: "bg-red-50 dark:bg-red-950/30",
    text: "text-red-600 dark:text-red-400",
    border: "border-red-300 dark:border-red-800",
    hover: "hover:bg-red-100 dark:hover:bg-red-950/50",
  },
  Svelte: {
    bg: "bg-orange-50 dark:bg-orange-950/30",
    text: "text-orange-600 dark:text-orange-400",
    border: "border-orange-300 dark:border-orange-800",
    hover: "hover:bg-orange-100 dark:hover:bg-orange-950/50",
  },
  "Next.js": {
    bg: "bg-gray-50 dark:bg-gray-900/30",
    text: "text-gray-900 dark:text-gray-100",
    border: "border-gray-300 dark:border-gray-700",
    hover: "hover:bg-gray-100 dark:hover:bg-gray-900/50",
  },
  Astro: {
    bg: "bg-purple-50 dark:bg-purple-950/30",
    text: "text-purple-600 dark:text-purple-400",
    border: "border-purple-300 dark:border-purple-800",
    hover: "hover:bg-purple-100 dark:hover:bg-purple-950/50",
  },

  // CSS & Styling
  "Tailwind CSS": {
    bg: "bg-cyan-50 dark:bg-cyan-950/30",
    text: "text-cyan-600 dark:text-cyan-400",
    border: "border-cyan-300 dark:border-cyan-800",
    hover: "hover:bg-cyan-100 dark:hover:bg-cyan-950/50",
  },
  CSS: {
    bg: "bg-blue-50 dark:bg-blue-950/30",
    text: "text-blue-600 dark:text-blue-400",
    border: "border-blue-300 dark:border-blue-800",
    hover: "hover:bg-blue-100 dark:hover:bg-blue-950/50",
  },
  SASS: {
    bg: "bg-pink-50 dark:bg-pink-950/30",
    text: "text-pink-600 dark:text-pink-400",
    border: "border-pink-300 dark:border-pink-800",
    hover: "hover:bg-pink-100 dark:hover:bg-pink-950/50",
  },

  // Backend
  "Node.js": {
    bg: "bg-green-50 dark:bg-green-950/30",
    text: "text-green-600 dark:text-green-400",
    border: "border-green-300 dark:border-green-800",
    hover: "hover:bg-green-100 dark:hover:bg-green-950/50",
  },
  Express: {
    bg: "bg-gray-50 dark:bg-gray-900/30",
    text: "text-gray-900 dark:text-gray-100",
    border: "border-gray-300 dark:border-gray-700",
    hover: "hover:bg-gray-100 dark:hover:bg-gray-900/50",
  },
  NestJS: {
    bg: "bg-red-50 dark:bg-red-950/30",
    text: "text-red-600 dark:text-red-400",
    border: "border-red-300 dark:border-red-800",
    hover: "hover:bg-red-100 dark:hover:bg-red-950/50",
  },
  Nest: {
    bg: "bg-red-50 dark:bg-red-950/30",
    text: "text-red-600 dark:text-red-400",
    border: "border-red-300 dark:border-red-800",
    hover: "hover:bg-red-100 dark:hover:bg-red-950/50",
  },
  Django: {
    bg: "bg-green-50 dark:bg-green-950/30",
    text: "text-green-700 dark:text-green-400",
    border: "border-green-300 dark:border-green-800",
    hover: "hover:bg-green-100 dark:hover:bg-green-950/50",
  },
  FastAPI: {
    bg: "bg-teal-50 dark:bg-teal-950/30",
    text: "text-teal-600 dark:text-teal-400",
    border: "border-teal-300 dark:border-teal-800",
    hover: "hover:bg-teal-100 dark:hover:bg-teal-950/50",
  },

  // Languages
  TypeScript: {
    bg: "bg-blue-50 dark:bg-blue-950/30",
    text: "text-blue-600 dark:text-blue-400",
    border: "border-blue-300 dark:border-blue-800",
    hover: "hover:bg-blue-100 dark:hover:bg-blue-950/50",
  },
  JavaScript: {
    bg: "bg-yellow-50 dark:bg-yellow-950/30",
    text: "text-yellow-600 dark:text-yellow-400",
    border: "border-yellow-300 dark:border-yellow-800",
    hover: "hover:bg-yellow-100 dark:hover:bg-yellow-950/50",
  },
  Python: {
    bg: "bg-blue-50 dark:bg-blue-950/30",
    text: "text-blue-600 dark:text-blue-400",
    border: "border-blue-300 dark:border-blue-800",
    hover: "hover:bg-blue-100 dark:hover:bg-blue-950/50",
  },
  Java: {
    bg: "bg-red-50 dark:bg-red-950/30",
    text: "text-red-600 dark:text-red-400",
    border: "border-red-300 dark:border-red-800",
    hover: "hover:bg-red-100 dark:hover:bg-red-950/50",
  },
  Go: {
    bg: "bg-cyan-50 dark:bg-cyan-950/30",
    text: "text-cyan-600 dark:text-cyan-400",
    border: "border-cyan-300 dark:border-cyan-800",
    hover: "hover:bg-cyan-100 dark:hover:bg-cyan-950/50",
  },
  Rust: {
    bg: "bg-orange-50 dark:bg-orange-950/30",
    text: "text-orange-600 dark:text-orange-400",
    border: "border-orange-300 dark:border-orange-800",
    hover: "hover:bg-orange-100 dark:hover:bg-orange-950/50",
  },

  // Databases
  MongoDB: {
    bg: "bg-green-50 dark:bg-green-950/30",
    text: "text-green-600 dark:text-green-400",
    border: "border-green-300 dark:border-green-800",
    hover: "hover:bg-green-100 dark:hover:bg-green-950/50",
  },
  PostgreSQL: {
    bg: "bg-blue-50 dark:bg-blue-950/30",
    text: "text-blue-600 dark:text-blue-400",
    border: "border-blue-300 dark:border-blue-800",
    hover: "hover:bg-blue-100 dark:hover:bg-blue-950/50",
  },
  MySQL: {
    bg: "bg-blue-50 dark:bg-blue-950/30",
    text: "text-blue-600 dark:text-blue-400",
    border: "border-blue-300 dark:border-blue-800",
    hover: "hover:bg-blue-100 dark:hover:bg-blue-950/50",
  },
  Redis: {
    bg: "bg-red-50 dark:bg-red-950/30",
    text: "text-red-600 dark:text-red-400",
    border: "border-red-300 dark:border-red-800",
    hover: "hover:bg-red-100 dark:hover:bg-red-950/50",
  },
  SQLite: {
    bg: "bg-sky-50 dark:bg-sky-950/30",
    text: "text-sky-600 dark:text-sky-400",
    border: "border-sky-300 dark:border-sky-800",
    hover: "hover:bg-sky-100 dark:hover:bg-sky-950/50",
  },
  Firebase: {
    bg: "bg-amber-50 dark:bg-amber-950/30",
    text: "text-amber-600 dark:text-amber-400",
    border: "border-amber-300 dark:border-amber-800",
    hover: "hover:bg-amber-100 dark:hover:bg-amber-950/50",
  },

  // Tools & Services
  Docker: {
    bg: "bg-blue-50 dark:bg-blue-950/30",
    text: "text-blue-600 dark:text-blue-400",
    border: "border-blue-300 dark:border-blue-800",
    hover: "hover:bg-blue-100 dark:hover:bg-blue-950/50",
  },
  Git: {
    bg: "bg-orange-50 dark:bg-orange-950/30",
    text: "text-orange-600 dark:text-orange-400",
    border: "border-orange-300 dark:border-orange-800",
    hover: "hover:bg-orange-100 dark:hover:bg-orange-950/50",
  },
  AWS: {
    bg: "bg-orange-50 dark:bg-orange-950/30",
    text: "text-orange-600 dark:text-orange-400",
    border: "border-orange-300 dark:border-orange-800",
    hover: "hover:bg-orange-100 dark:hover:bg-orange-950/50",
  },
  Vercel: {
    bg: "bg-gray-50 dark:bg-gray-900/30",
    text: "text-gray-900 dark:text-gray-100",
    border: "border-gray-300 dark:border-gray-700",
    hover: "hover:bg-gray-100 dark:hover:bg-gray-900/50",
  },
  Netlify: {
    bg: "bg-teal-50 dark:bg-teal-950/30",
    text: "text-teal-600 dark:text-teal-400",
    border: "border-teal-300 dark:border-teal-800",
    hover: "hover:bg-teal-100 dark:hover:bg-teal-950/50",
  },

  // Libraries
  "Chart.js": {
    bg: "bg-pink-50 dark:bg-pink-950/30",
    text: "text-pink-600 dark:text-pink-400",
    border: "border-pink-300 dark:border-pink-800",
    hover: "hover:bg-pink-100 dark:hover:bg-pink-950/50",
  },
  Stripe: {
    bg: "bg-purple-50 dark:bg-purple-950/30",
    text: "text-purple-600 dark:text-purple-400",
    border: "border-purple-300 dark:border-purple-800",
    hover: "hover:bg-purple-100 dark:hover:bg-purple-950/50",
  },
  Swagger: {
    bg: "bg-green-50 dark:bg-green-950/30",
    text: "text-green-600 dark:text-green-400",
    border: "border-green-300 dark:border-green-800",
    hover: "hover:bg-green-100 dark:hover:bg-green-950/50",
  },
  Markdown: {
    bg: "bg-gray-50 dark:bg-gray-900/30",
    text: "text-gray-900 dark:text-gray-100",
    border: "border-gray-300 dark:border-gray-700",
    hover: "hover:bg-gray-100 dark:hover:bg-gray-900/50",
  },

  // Design Tools
  Figma: {
    bg: "bg-purple-50 dark:bg-purple-950/30",
    text: "text-purple-600 dark:text-purple-400",
    border: "border-purple-300 dark:border-purple-800",
    hover: "hover:bg-purple-100 dark:hover:bg-purple-950/50",
  },
  Postman: {
    bg: "bg-orange-50 dark:bg-orange-950/30",
    text: "text-orange-600 dark:text-orange-400",
    border: "border-orange-300 dark:border-orange-800",
    hover: "hover:bg-orange-100 dark:hover:bg-orange-950/50",
  },
  "VS Code": {
    bg: "bg-blue-50 dark:bg-blue-950/30",
    text: "text-blue-600 dark:text-blue-400",
    border: "border-blue-300 dark:border-blue-800",
    hover: "hover:bg-blue-100 dark:hover:bg-blue-950/50",
  },
  Linux: {
    bg: "bg-yellow-50 dark:bg-yellow-950/30",
    text: "text-yellow-600 dark:text-yellow-400",
    border: "border-yellow-300 dark:border-yellow-800",
    hover: "hover:bg-yellow-100 dark:hover:bg-yellow-950/50",
  },
};

// Color por defecto para tecnologías no mapeadas
export const defaultTechColor = {
  bg: "bg-primary-50 dark:bg-primary-950/30",
  text: "text-primary-600 dark:text-primary-400",
  border: "border-primary-300 dark:border-primary-800",
  hover: "hover:bg-primary-100 dark:hover:bg-primary-950/50",
};
