# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Qué es

Currículum web de una página, en español (`/`) e inglés (`/en/`), con React, TypeScript, Tailwind CSS v4 y Vite. Se publica en GitHub Pages (https://willmerg.github.io). No hay pruebas automáticas ni linter.

## Comandos

```bash
npm run dev         # desarrollo; el inglés está en /en/
npm run typecheck   # solo tipos
npm run build       # tipos, compilación y HTML pregenerado en dist/
npm run preview     # sirve dist/; úsalo para revisar CSP, metadatos e hidratación
```

## Reglas del proyecto

- **El correo y el teléfono de Willmer no deben aparecer en ningún archivo.** El repositorio y la web son públicos; el contacto es solo por el formulario. Tampoco se enlaza su Twitter, porque el usuario delata el correo.
- La fuente de los datos profesionales es su CV: no inventar logros, fechas ni cifras.

## Arquitectura

**Pregenerado.** `npm run build` compila el cliente (`src/main.tsx`) y una versión de servidor (`src/entry-server.tsx`). Después, `scripts/prerender.mjs` escribe un HTML completo por idioma, con sus metadatos y la CSP, y React lo hidrata. Por eso los componentes no pueden leer `window` ni la fecha al renderizar. `npm run dev` no pasa por este paso: ni la CSP ni los metadatos existen ahí.

**CSP.** Está en `scripts/prerender.mjs` y bloquea lo que no sea propio, de Web3Forms o de hCaptcha. No admite estilos en línea: el atributo `style` de React no funciona en el HTML pregenerado, usa clases de Tailwind. Cualquier servicio externo nuevo hay que añadirlo ahí.

**Textos.** Todos están en `src/i18n/es.ts` y `en.ts`, con el tipo `Content` de `types.ts`: si falta una traducción, no compila. El idioma sale de la ruta.

**Colores.** Son variables por función en `src/index.css`; el tema oscuro solo cambia sus valores, así que no se usan variantes `dark:`.

**Barra de trayectoria.** En `src/components/Experience.tsx`, los anchos son meses escritos a mano (`grow-[60]`). Hay que actualizarlos al cambiar la experiencia.

**Formulario.** `src/components/Contact.tsx` envía a Web3Forms con hCaptcha, que se carga al enfocar el primer campo. La clave está en `src/config.ts` y es pública por diseño. Si falta, la compilación local avisa y la de CI falla.

## Publicación

Cada push a `master` ejecuta `.github/workflows/deploy.yml`. El origen de Pages debe ser «GitHub Actions», no una rama. Las acciones están fijadas por SHA.
