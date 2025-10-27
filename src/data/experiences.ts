import type { Experience } from "../types";

const company =
  "Agencia de Gobierno Electrónico y Tecnologías de Información y Comunicación - AGETIC";

export const experiences: Experience[] = [
  {
    position:
      "Consultor Individual en línea - Técnico en desarrollo de software",
    company: company,
    period: "Enero 2025 - Presente",
    description:
      "Apoyo en el desarrollo y mantenimiento de varios sistemas, realizando la implementación de nuevas funcionalidades y la optimización de las existentes utilizando Next.js y Nest.js.",
    technologies: [
      "Nest.js",
      "Next.js",
      "PostgreSQL",
      "Docker",
      "Mosparo",
      "Redis",
      "RabbitMQ",
    ],
  },
  {
    position:
      "Consultor individual de línea - Técnico IX en mantenimiento de sistemas",
    company: company,
    period: "Febrero 2024 - Julio 2024",
    description:
      "Desarrollo de una plataforma de software libre tipo Stack Overflow con Next.js y Nest.js, implementando gestión de usuarios, preguntas y respuestas, votaciones y sockets.",
    technologies: [
      "Nest.js",
      "Next.js",
      "PostgreSQL",
      "Docker",
      "Socket.io",
      "Redis",
      "RabbitMQ",
    ],
  },
  {
    position: "Consultor Individual en línea de Desarrollo de Software",
    company: company,
    period: "Noviembre 2023 - Diciembre 2023",
    description:
      "Apoyo en el desarrollo del Sistema de Pasarela de Pagos del Estado (PPE), realizando la implementación de los módulos necesarios para la parte administrativa utilizando la tecnología de Next.js.",
    technologies: ["Nest.js", "Next.js", "PostgreSQL", "Docker"],
  },
  {
    position: "Pasante Desarrollador de Sistemas",
    company: company,
    period: "Mayo 2023 - Octubre 2023",
    description:
      "Desarrollo de un Sistema de Guía De Contactos del Estado (GCE), utilizando las tecnologias de NestJs, Postgresql, PostGis y Next.js.",
    technologies: ["Nest.js", "Next.js", "PostgreSQL", "Docker"],
  },
  {
    position: "Pasante - Voluntario",
    company: "Fundación Educar Para La Vida",
    period: "Enero 2022 - Julio 2022",
    description:
      "Creación y desarrollo de dos videojuegos de aprendizaje para niños de 5 a 7 años para las plataformas de Windows y Android, utilizando la herramienta Unity.",
    technologies: ["Unity", "C#", "Android", "Windows"],
  },
];
