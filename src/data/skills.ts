import type { SkillCategory } from "../types";

export const skills: SkillCategory[] = [
  {
    category: "Frontend",
    items: [
      { name: "React", level: 90 },
      { name: "Vue.js", level: 30 },
      { name: "TypeScript", level: 88 },
      { name: "Next.js", level: 95 },
      { name: "Tailwind CSS", level: 65 },
      { name: "Material UI", level: 80 },
      { name: "Astro", level: 60 },
    ],
  },
  {
    category: "Backend",
    items: [
      { name: "Express", level: 88 },
      { name: "Nest.js", level: 92 },
      { name: "TypeScript", level: 88 },
      { name: "PostgreSQL", level: 82 },
      { name: "MongoDB", level: 60 },
      { name: "Docker", level: 78 },
      { name: "RabbitMQ", level: 70 },
      { name: "Redis", level: 75 },
      { name: "TypeORM", level: 80 },
    ],
  },
  {
    category: "Herramientas",
    items: [
      { name: "Git", level: 92 },
      { name: "VS Code", level: 95 },
      { name: "Figma", level: 75 },
      { name: "Postman", level: 88 },
      { name: "Jest", level: 80 },
      { name: "Linux", level: 90 },
    ],
  },
];
