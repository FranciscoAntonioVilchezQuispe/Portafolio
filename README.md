# Portafolio personal

Portafolio profesional de una sola página organizado en las secciones Hero, Sobre mí, Proyectos, Habilidades y Contacto.

## Funciones

- Tema claro y oscuro.
- Proyectos con filtro por categoría y detalle en un modal con galería, utilizable con teclado.
- Alcance por módulos en los proyectos que lo definen.
- Folleto PDF descargable por proyecto.
- Formulario de contacto que envía desde el navegador con Web3Forms.
- Imagen para redes sociales generada por la aplicación (`src/app/opengraph-image.tsx`).

## Stack

- Next.js 16 (App Router), React 19 y TypeScript 5.
- Tailwind CSS 4, Framer Motion 12, React Hook Form 7, next-themes y Lucide.
- Fuentes Inter y JetBrains Mono cargadas con `next/font`.
- Sin base de datos.

## Puesta en marcha

Requisito: Node.js 20.9 o superior.

```bash
npm install
npm run dev
```

Abre `http://localhost:3000` en el navegador. Los comandos `dev` y `build` ejecutan antes `scripts/update-project-images.mjs` para regenerar `src/data/images-manifest.json`.

| Comando | Descripción |
| :--- | :--- |
| `npm run dev` | Regenera el manifiesto de capturas e inicia el servidor de desarrollo |
| `npm run build` | Regenera el manifiesto de capturas y compila para producción |
| `npm run start` | Inicia el servidor de producción tras compilar |
| `npm run lint` | Ejecuta ESLint sobre el proyecto |

## Variables de entorno

Crea un archivo `.env.local` en la raíz del repositorio con estas variables:

| Variable | Para qué | Si falta |
| :--- | :--- | :--- |
| `NEXT_PUBLIC_BRAND_NAME` | Nombre de marca mostrado en el portafolio | `DevPortfolio` |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Correo del enlace de contacto, del aviso de error y de los folletos | vacío |
| `NEXT_PUBLIC_WEB3FORMS_KEY` | Clave pública para enviar el formulario con Web3Forms | vacío |
| `NEXT_PUBLIC_GITHUB_URL` | Enlace al perfil de GitHub | `#` |
| `NEXT_PUBLIC_LINKEDIN_URL` | Enlace al perfil de LinkedIn | `#` |

`.env.production` está versionado y solo debe contener valores `NEXT_PUBLIC_*`, que son públicos.

## Estructura

```text
.
├── src/
│   ├── app/          # página, layout, estilos, folleto, imagen social
│   ├── components/   # layout/, sections/, ui/
│   ├── data/         # proyectos, habilidades, manifiesto
│   └── lib/          # configuración, animaciones, utilidades
├── public/
│   ├── screenshots/  # capturas por proyecto
│   └── folletos/     # PDFs descargables
└── scripts/          # generación del manifiesto de capturas
```

## Cómo actualizar el contenido

- Proyectos en `src/data/projects.ts`; habilidades en `src/data/skills.ts`.
- Capturas de 1600×900 en `public/screenshots/<id-del-proyecto>/`, con nombres numéricos (`1.png`, `2.png`; también `jpg`, `jpeg` y `webp`). La de número menor es la portada.
- Los PDF de `public/folletos/<id-del-proyecto>.pdf` son archivos estáticos: hay que regenerarlos si cambia el proyecto.
- Los colores se definen solo en `src/app/globals.css`.

## Despliegue

Vercel despliega cada push a `main`.
