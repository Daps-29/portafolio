# Portafolio Full Stack

Un portafolio moderno y responsivo para desarrolladores full stack, construido con Astro y Tailwind CSS.

## ✨ Características

- 🎨 Diseño moderno y atractivo
- 🌓 Modo oscuro/claro con toggle
- 📱 Completamente responsivo
- ⚡ Optimizado para rendimiento con Astro
- 🎯 Secciones: Hero, Sobre Mí, Proyectos, Habilidades y Contacto
- 🔧 TypeScript para mayor seguridad de tipos
- 💅 Estilizado con Tailwind CSS

## 🚀 Instalación

```bash
# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev

# Compilar para producción
npm run build

# Previsualizar build de producción
npm run preview
```

## 📂 Estructura del Proyecto

```
/
├── public/
├── src/
│   ├── components/
│   │   ├── Navbar.astro
│   │   ├── Hero.astro
│   │   ├── About.astro
│   │   ├── Projects.astro
│   │   ├── Skills.astro
│   │   ├── Contact.astro
│   │   └── Footer.astro
│   ├── layouts/
│   │   └── Layout.astro
│   └── pages/
│       └── index.astro
├── astro.config.mjs
├── tailwind.config.mjs
└── package.json
```

## 🎨 Personalización

### Cambiar colores

Edita `tailwind.config.mjs` para personalizar la paleta de colores:

```js
theme: {
  extend: {
    colors: {
      primary: {
        // Tus colores personalizados
      },
    },
  },
}
```

### Modificar contenido

- **Información personal**: Edita los componentes en `src/components/`
- **Proyectos**: Actualiza el array `projects` en `src/components/Projects.astro`
- **Habilidades**: Modifica el array `skills` en `src/components/Skills.astro`

## 🛠️ Tecnologías

- [Astro](https://astro.build/) - Framework web moderno
- [Tailwind CSS](https://tailwindcss.com/) - Framework CSS utility-first
- [TypeScript](https://www.typescriptlang.org/) - JavaScript con tipos

## 📝 Licencia

MIT

## 🤝 Contribuir

Las contribuciones son bienvenidas. Siéntete libre de abrir issues o pull requests.

## ⚙️ Configurar variables de entorno para el formulario de contacto

El formulario de contacto utiliza un endpoint serverless que envía correos vía SMTP. Crea un archivo `.env` en la raíz (no lo subas al repo) y copia los valores desde `.env.example`.

Variables necesarias (agrega estas en Vercel en Settings → Environment Variables cuando despliegues):

- SMTP_HOST — host SMTP (ej. smtp.gmail.com o mailtrap)
- SMTP_PORT — puerto SMTP (465 para SSL, 587 para TLS, Mailtrap usa 2525)
- SMTP_USER — usuario/username del servicio SMTP
- SMTP_PASS — password o app password
- CONTACT_TO — correo que recibirá los mensajes (tu email)

Ejemplo local:

```env
# .env (local - NO subir)
SMTP_HOST=smtp.mailtrap.io
SMTP_PORT=2525
SMTP_USER=your_user
SMTP_PASS=your_pass
CONTACT_TO=tuemail@dominio.com
```

En Vercel: ve a tu proyecto → Settings → Environment Variables y añade las mismas variables para `Production` (y `Preview` si quieres pruebas automáticas).

Si prefieres usar SendGrid u otro servicio, puedo adaptar el endpoint para usar su API en lugar de SMTP.
