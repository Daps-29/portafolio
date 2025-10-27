import type { Project } from "../types";

export const projects: Project[] = [
  {
    title: "SISTEMA CRM PARA GESTIÓN DE CLIENTES",
    description:
      "Sistema CRM completo con gestión de clientes, seguimiento de tokens, validación de firma digital.",
    tech: ["Next.js", "Nest.js", "PostgreSQL", "Docker"],
    link: "http://104.131.186.176/login",
  },
  {
    title: "SISTEMA DE RESERVAS Y TORNEOS PARA PADEL",
    description:
      "Aplicación de gestión de reservas y torneos para pádel con funcionalidades de calendario, notificaciones y pago en línea.",
    tech: ["Next.js", "Nest.js", "PostgreSQL", "TypeORM", "Docker"],
    link: "http://83.147.38.41:8080/",
  },
  {
    title: "SISTEMA DE ENVIO DE CORREOS",
    description:
      "Sistema para el registro de clientes para poder enviar correos personalizados y masivos.",
    tech: ["Nest.js", "PostgreSQL", "Docker"],
    github: "https://github.com/Daps-29/envialo-ya-backend",
  },
];
