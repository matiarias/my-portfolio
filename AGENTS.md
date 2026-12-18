# AGENTS.md — Portfolio de Matias Arias

Guía para agentes y desarrolladores que trabajan en este repositorio.

## Contexto

Portfolio personal de una sola página de **Matias Arias**, Software Engineer especializado en frontend. Usa Next.js Pages Router y mantiene estas secciones: Home, About, Experience, Projects y Contact.

**Deploy:** [matiasarias.vercel.app](https://matiasarias.vercel.app/)

## Stack

| Categoría  | Tecnología                         |
| ---------- | ---------------------------------- |
| Runtime    | Node.js 24+                        |
| Framework  | Next.js 16, Pages Router           |
| UI         | React 19, TypeScript 5             |
| Estilos    | Tailwind CSS 3                     |
| Animación  | Framer Motion                      |
| Tipografía | Sora y Lato locales con Fontsource |
| Contacto   | Email, LinkedIn y GitHub           |
| Iconos     | react-icons                        |
| Calidad    | ESLint 9 + eslint-config-next 16   |

No migrar a App Router salvo pedido explícito. No incorporar librerías de UI nuevas sin necesidad.

## Arquitectura y datos

```text
pages/                 Rutas y metadatos SEO
components/            Secciones principales
data/                  Datos estáticos tipados
hooks/                 Hooks compartidos, incluido acceso al contenido localizado
types/                 Interfaces compartidas
styles/globals.css     Tailwind global y componentes visuales comunes
.agents/skills/        Skills externas instaladas localmente (ignoradas por Git)
```

- Usar el alias `@/` para imports internos.
- Mantener los tipos simples. Los datos estructurales de experiencia viven en `data/experienceData.ts`; sus roles, fechas y highlights localizados están en `data/portfolioContent.ts`.
- El contenido visible está en `data/portfolioContent.ts`, con locales `en` y `es`; los datos estructurales compartidos (assets, links y tecnologías) se mantienen en `data/`.
- No usar Zustand para el idioma. `usePortfolioContent` obtiene el idioma actual desde el router de Next.js.
- No existe pantalla de carga, sección Skills ni imagen de perfil en About.
- El CV es la fuente de verdad para contenido profesional y herramientas; no inventar experiencia, métricas ni tecnologías.

## Sistema visual y accesibilidad

- Tailwind es la única librería de estilos. Reutilizar `section-shell`, `panel`, `section-heading` y los tokens de `styles/globals.css`.
- Punta Negra LOFI. Usar los tokens lake de Tailwind para fondo azul tinta (#101923), superficies pizarra (#1B2836), texto marfil (#F6F1E9) y gris (#BAC6D2), acciones durazno (#FFAF8C) y foco azul bruma (#B6C7FA).
- Mantener la densidad actual de secciones: `py-10` en mobile y `md:py-14` en desktop. No duplicar márgenes verticales entre secciones sin un motivo de contenido.
- Los títulos de sección no usan labels decorativos como `Signal / …`.
- Todo control interactivo debe tener etiqueta accesible, `focus-visible` y soporte para `prefers-reduced-motion`.
- La navegación móvil usa un panel lateral azul tinta con fondo translúcido. Cuando está abierto, el documento se bloquea con `body` fijo para evitar scroll de fondo; el drawer usa `100dvh` y es su propia región desplazable. Resaltar el enlace activo mediante `aria-current="location"`, borde lateral, fondo durazno tenue y negrita. Conservar cierre por overlay, Escape, botón y links internos.
- La grilla de Experience no debe usar un fondo o borde de contenedor que produzca celdas vacías; cada card posee su propio borde y superficie.

- Conservar el encuadre 2:1 de los WebP y las coordenadas de luz del refugio en el SVG. La luz depende de la reproducción real. Al cambiar la portada o el texto social, regenerar las tarjetas en ambos idiomas con npm run cards. Mantener robots.txt y sitemap.xml alineados con las URL canónicas.
- Mantener independientes los controles de envío y copia de email. Usar enlaces reales para LinkedIn y GitHub.

## Contenido y metadatos

- Hero: Software Engineer, React, TypeScript, Next.js, Node.js, NestJS y agentic development como propuesta principal. Santander y banking aparecen como evidencia dentro de Experience, no como posicionamiento principal.
- El portfolio usa i18n nativo del Pages Router: español por defecto en `/` e inglés en `/en`, sin detección automática. Mantener los enlaces antiguos de `/es` con la URL canónica `/`, sin redirección adicional. Mantener los metadatos, `html[lang]`, canonical y alternates en ambos idiomas.
- Mantener el favicon de la cordillera en `public/favicon.svg` y su versión PNG de 180 × 180 para iOS y navegadores sin soporte SVG.
- El selector `EN | ES` se ubica en el extremo derecho del navbar y debe preservar la sección hash actual al cambiar idioma.
- About puede incluir: GitHub Copilot, OpenCode, Devin, Claude Code y Codex. No añadir Cursor sin una fuente actualizada que lo respalde.
- Mantener título, description, Open Graph y Twitter de `pages/index.tsx` alineados con el Hero.
- El email público único es `maticarlosarias@gmail.com`.

## Comandos y entorno

```bash
npm run dev
npm run lint
npm run format:check
npm run typecheck
npm test
npm run build
npm run test:e2e
```

`npm run lint` usa la configuración flat en `eslint.config.mjs`; no usar `next lint`. El chequeo usa el validador generado por `next typegen` en `.next/types`. Excluir solo su duplicado `.next/dev/types/validator.ts` para que el servidor local y el build puedan coexistir sin declarar dos veces `PagesPageConfig`.

## Flujo de trabajo

- Revisar README.md y AGENTS.md antes de cada commit y push. Actualizarlos siempre que cambien comandos, convenciones, arquitectura, interfaz, dependencias relevantes o flujos de uso.
- Instalar con npm ci. Husky valida ramas al crearlas, en el commit y en el destino del push. Usar main o una descripción con prefijo feat/, fix/, refactor/, chore/, docs/, test/, ci/ o codex/. Conservar lint-staged al confirmar y format:check antes del push. Para aplicar Prettier a todo el repositorio usar npm run format.
- Conservar la portada ilustrada de San Juan sin partículas, con profundidad controlada por `scroll` de Framer Motion, música por gesto y movimiento reducido. Mantener contenido semántico del servidor, Radio Atlas destacado seguido de seis proyectos y trayectoria agrupada por empresa con todos los logros visibles. Mantener imágenes y controles estables en hover y foco. Conservar el desplazamiento táctil sin pellizco con touch-action. Definir capturas y enlaces localizados en data/projectsData.ts. Revisar [DESIGN.md](DESIGN.md) y las pruebas de axe en Chromium para cambios de interfaz.
- Verificar ambos idiomas, teclado, foco, audio y mobile. Ejecutar Playwright contra el build en 3100 o PLAYWRIGHT_BASE_URL. Mantener su imagen de CI sincronizada con la versión instalada y auditar el lockfile sin aplicar correcciones automáticas.

## Documentación y evidencia de cada PR

- Antes de **cada push**, revisar README.md y AGENTS.md contra el diff completo. Actualizar ambos cuando corresponda, incluidas las capturas que hayan quedado desactualizadas.
- Usar siempre la [plantilla de PR](.github/pull_request_template.md). Explicar objetivo, cambios, decisiones, documentación afectada, pasos de verificación, resultados y limitaciones. Enlazar la ejecución de CI del commit vigente y mantener la evidencia al día tras cada push.
- Si cambia la interfaz, insertar capturas reales de escritorio y móvil con texto alternativo, incluyendo los estados e idiomas relevantes. Guardarlas en docs/screenshots y usar enlaces que funcionen en GitHub. Si no hay cambios visuales, indicarlo y adjuntar evidencia técnica equivalente.
- Verificar enlaces, omitir datos privados y explicar cómo revertir los cambios.

## Skills del proyecto

Las cinco skills externas se versionan en `skills-lock.json`. Después de `npm ci`, ejecutar `npm run skills:install` desde la raíz al clonar o cuando cambie el lockfile. La CLI verifica los hashes y restaura las carpetas en `.agents/skills/`, ignorada por Git. El build y el despliegue son independientes de este paso.

Revisar la fuente, el commit y los hashes al actualizar dependencias de skills. Mantener las convenciones propias en este documento. Leer el `SKILL.md` correspondiente según la tarea.

- `frontend-design` para diseño visual. Leer `.agents/skills/frontend-design/SKILL.md` completo antes de iniciar un refactor visual relevante y seguir su guía.
- `ui-taste` de Uizze para refinar jerarquía, estados e interacción según DESIGN.md. Verificar digest y hash al actualizar.
- `modern-web-guidance` para CSS, navegación y comportamiento del navegador. Consultar la guía del patrón y comprobar la compatibilidad.
- `vercel-react-best-practices` para componentes de React y Next.js, efectos y rendimiento.
- `web-design-guidelines` para revisar semántica, accesibilidad, teclado, foco e interacción táctil.

Mantener el nombre «Portfolio interactivo» en español e «Interactive Portfolio» en inglés, tanto en About como en Projects y sus capturas.
