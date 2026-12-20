# My Portfolio — UI Refresh · Plan de continuidad

> Documento de traspaso para retomar la implementación con cualquier agente/modelo.
> Estado: **NO INICIADO** · Última actualización: 2026-12-19
> Repo: https://github.com/matiarias/my-portfolio
> Base: `main` @ `0bc559c07932e8d9eb31dcaa1e5da90915b27d28` (merge del 2026-12-18)
> Branch de trabajo: `feat/ui-refresh`

---

## 0. Cómo usar este documento

1. Leer completo antes de tocar código.
2. Revisar `git status`, branch actual y último commit.
3. Ejecutar la línea base de verificación (sección 12).
4. Buscar la primera tarea sin marcar en el tablero (sección 1).
5. Implementar **una tarea por vez**, con su criterio de aceptación.
6. Marcar la tarea, agregar una línea al registro de progreso (sección 14) con fecha, commit y notas.
7. No avanzar de etapa sin tests, docs y capturas actualizados.

Regla de oro: **la esencia no se negocia**. Ver invariantes en 3.2.

---

## 1. Tablero de progreso

### Etapa 0 — Preparación

- [x] T0.1 Crear carpeta de trabajo y mover la sesión
- [x] T0.2 Clonar repo e instalar dependencias
- [x] T0.3 Crear branch `feat/ui-refresh`
- [x] T0.4 Instalar skills y leer `frontend-design/SKILL.md`
- [x] T0.5 Línea base: tests, build, capturas actuales
- [x] T0.6 Registrar hallazgos y decisiones en este doc

### Etapa 1 — Fundación de audio + Navbar

- [x] T1.1 Crear `AudioProvider` y `useAudio`
- [x] T1.2 Mover `<audio>` de `Hero`/`MusicBar` al provider en `_app`
- [x] T1.3 Verificar persistencia al cambiar idioma
- [x] T1.4 Crear `PlayerDeck` (hero) y `PlayerChip` (navbar/drawer)
- [x] T1.5 Rediseñar `NavBar`: marca, transparencia, scrim
- [x] T1.6 Progreso de scroll como cordillera
- [x] T1.7 Drawer móvil: marca, player, idioma, foco correcto
- [x] T1.8 Tests de audio, navbar y foco

### Etapa 2 — Hero

- [x] T2.1 Recomponer layout del hero
- [x] T2.2 Estado de disponibilidad + hora local
- [x] T2.3 Cabaña que respira + analizador RMS con fallback
- [x] T2.4 Media Session API
- [x] T2.5 Responsive y reduced motion
- [x] T2.6 Tests del hero y del player

### Etapa 3 — Experiencia

- [x] T3.1 Timeline por empresa/rol
- [x] T3.2 Chips de tecnologías accesibles
- [x] T3.3 Estilos responsive y rail de fechas
- [x] T3.4 Tests de contenido y semántica

### Etapa 4 — Proyectos

- [x] T4.1 Destacado tipo “funda de disco”
- [x] T4.2 Grilla 3 columnas + índices + chips
- [x] T4.3 Toggle Cuadrícula / Lista
- [x] T4.4 Actualizar `sizes`, anclas y foco
- [x] T4.5 Tests de anclas, idioma y toggle

### Etapa 5 — Contacto + Footer

- [x] T5.1 Postal única con email protagonista
- [x] T5.2 Filas de LinkedIn/GitHub
- [x] T5.3 Horizonte de cordillera unificado
- [x] T5.4 Footer con hora/estado
- [x] T5.5 Tests de copiado, enlaces y foco

### Etapa 6 — About + sistema global

- [x] T6.1 About editorial + ficha de datos
- [x] T6.2 Tira de agentes y pasos
- [x] T6.3 Fondo noche, reglas, chips, tipografía
- [x] T6.4 Reveals accesibles
- [x] T6.5 Tests de About

### Etapa 7 — Calidad y cierre

- [x] T7.1 Auditoría a11y (axe + manual)
- [x] T7.2 Tests unitarios/e2e completos
- [x] T7.3 README, DESIGN, AGENTS, CLAUDE
- [x] T7.4 Capturas desktop/mobile ES/EN
- [x] T7.5 Formato, lint, typecheck, test, build, e2e, audit
- [ ] T7.6 PR con plantilla, evidencia y rollback

---

## 2. Objetivo

Elevar el portfolio a una UI más original y auténtica **sin perder la esencia “Punta Negra LOFI”**: paisaje nocturno, cabaña, música opcional y calma editorial. La metáfora rectora es **“Punta Negra, 21:40 — una transmisión tranquila desde la cabaña”**, aplicada como textura y microdetalle, nunca como disfraz.

Resultados esperados:

- La música deja de estar escondida: track con nombre, player persistente, cabaña que respira.
- El navbar tiene identidad (isotipo + wordmark), respira sobre el hero y acompaña el scroll.
- Experience deja de ser un tarjetón y se vuelve un recorrido escaneable.
- Projects diferencia el destacado y convierte el resto en una grilla con ritmo, más un modo lista.
- Contact convierte el email en el protagonista dentro de una postal única.
- About explica el trabajo con agentes de IA con una tira visual, no con dos párrafos planos.
- Accesibilidad y rendimiento mejoran, no empeoran.

**No objetivos:** rediseñar el paisaje, cambiar la paleta/fuentes, migrar a App Router, agregar librerías de UI, agregar secciones nuevas, inventar experiencia/métricas/tecnologías, partículas.

---

## 3. Contexto del repo

### 3.1 Stack y arquitectura

| Categoría  | Tecnología                                     |
| ---------- | ---------------------------------------------- |
| Runtime    | Node.js 24+ (local: v24.22.2)                  |
| Framework  | Next.js 16, Pages Router                       |
| UI         | React 19, TypeScript 5                         |
| Estilos    | Tailwind CSS 3                                 |
| Animación  | Framer Motion 12                               |
| Tipografía | Sora variable + Lato (Fontsource, local)       |
| Iconos     | react-icons                                    |
| Tests      | Vitest + Testing Library, Playwright, axe-core |

Mapa:

```text
pages/                 Rutas y metadatos SEO
components/            Secciones y UI
data/                  Datos estáticos tipados + copy bilingüe
hooks/                 Hooks compartidos
types/                 Interfaces
styles/globals.css     Tailwind + componentes visuales
docs/screenshots/      Evidencia visual
e2e/                   Playwright + axe
test/                  Vitest
```

Reglas del repo que se mantienen:

- Alias `@/` para imports internos.
- Copy visible en `data/portfolioContent.ts` (`en`/`es`), datos estructurales en `data/*.ts`.
- `usePortfolioContent` lee el locale del router; no Zustand.
- Tailwind es la única librería de estilos.
- No migrar a App Router.
- No agregar librerías de UI sin necesidad.

### 3.2 Invariantes (no romper)

1. Encuadre 2:1 de `andes.webp`/`andes-small.webp` y coordenadas de la luz del refugio en `components/Landscape.tsx` (`viewBox="0 0 1774 887"`).
2. Paleta `lake`: ink `#101923`, surface `#1B2836`, ivory `#F6F1E9`, muted `#BAC6D2`, peach `#FFAF8C`, mist `#B6C7FA`.
3. Fuentes Sora + Lato. No agregar una tercera.
4. Densidad: `section-shell` con `py-10 md:py-14`; no duplicar márgenes sin motivo.
5. Títulos de sección: `h2` + línea, **sin labels decorativos** tipo “Signal / …”.
6. Todos los logros de Experience visibles en el HTML inicial. Sin `<details>` ni acordeones (los tests lo verifican).
7. Anclas `#project-1…7`, orden de proyectos y agrupación de Experience por empresa.
8. Contenido semántico sin JS (los headings y Contact deben verse sin JavaScript).
9. Objetivos táctiles ≥ 44 px; foco visible; `prefers-reduced-motion`.
10. Imágenes y controles **estables** en hover/foco. Nada de zoom ni desplazamiento de capturas.
11. Sin partículas.
12. Bilingüe completo: toda cadena nueva en `en` y `es`.
13. No inventar experiencia, métricas ni tecnologías. El CV es la fuente de verdad.
14. Email público único: `maticarlosarias@gmail.com`.
15. En Contact, enviar y copiar son acciones **independientes**.

### 3.3 Hallazgos de la revisión (motivan el plan)

- **Audio se corta al cambiar de idioma**: el `<audio>` vive en `Hero`; al cambiar de ruta se desmonta. Mover a `_app`.
- **Foco del drawer**: el cleanup siempre enfoca el botón hamburguesa, incluso al cerrar desde un link. Restaurar foco solo en cierres no navegacionales; al navegar, enfocar la sección destino.
- **Selector de idioma tapado** por el drawer en móvil. Moverlo dentro del drawer en móvil.
- **`aria-pressed` + label cambiante** en el botón de música: antipatrón. Usar botón de acción con label cambiante y `data-playing` para estilos.
- **`touch-action: pan-x pan-y`** bloquea el pinch zoom (WCAG 1.4.4). Cambiar política: `manipulation` en controles, sin bloqueo global. Requiere actualizar AGENTS/README/e2e.
- **`CLAUDE.md` dice “four guides”**; el lock, AGENTS y README dicen cinco.
- **Navbar sin marca** y opaco sobre el hero; el `favicon.svg` ya es un isotipo utilizable.
- **About**: el bloque de agentes de IA (lo más diferencial) está presentado como texto plano.
- **Contact**: el email pesa igual que LinkedIn/GitHub; tres tarjetas iguales.
- **Projects**: grilla 2 columnas monótona; el destacado se pierde.
- **Experience**: panel gigante con mucho texto y fechas poco escaneables.

### 3.4 Decisiones tomadas (por pedido del dueño: “aplicá todo el plan tal cual”)

| ID  | Decisión                                                                                    |
| --- | ------------------------------------------------------------------------------------------- |
| D1  | Metáfora **media**: track + cabaña + cordillera de progreso + chip persistente + tracklist. |
| D2  | Experience = **timeline por estaciones** (empresa → roles).                                 |
| D3  | Projects = **destacado + grilla 3 columnas + toggle Lista/Cuadrícula**.                     |
| D4  | Contact = **postal única**.                                                                 |
| D5  | Navbar = **isotipo del favicon + wordmark + player persistente**.                           |
| D6  | **Quitar** el bloqueo de pinch zoom y actualizar la política del repo.                      |
| D7  | Audio en **provider dentro de `_app`**; Media Session; analizador RMS con fallback.         |
| D8  | Mantener Framer Motion en esta iteración; evaluar reemplazo después de medir.               |
| D9  | Sin librerías nuevas de UI.                                                                 |

---

## 4. Entorno y preparación (Etapa 0)

### T0.1 Crear carpeta y mover la sesión

Ruta objetivo sugerida (confirmar con el dueño si prefiere un sibling):

```text
C:\Users\matta\Downloads\CV-2026\my-portfolio
```

Pasos:

1. Crear la carpeta (o dejar que `git clone` la cree).
2. Clonar el repo allí (T0.2).
3. Mover la sesión de OpenCode a esa carpeta:

```js
await tools.opencode.session.move({
  directory: "C:\\Users\\matta\\Downloads\\CV-2026\\my-portfolio",
});
```

> El movimiento ocurre en el próximo límite seguro. No ejecutar herramientas dependientes del destino en el mismo `execute`.

**Aceptación:** la sesión reporta el nuevo working directory y `git status` funciona dentro del repo.

### T0.2 Clonar e instalar

```powershell
git clone https://github.com/matiarias/my-portfolio.git "C:\Users\matta\Downloads\CV-2026\my-portfolio"
cd "C:\Users\matta\Downloads\CV-2026\my-portfolio"
npm ci
```

**Aceptación:** `node_modules` instalado, sin errores de engine (Node ≥ 24).

### T0.3 Branch

```powershell
git switch -c feat/ui-refresh
```

El hook de Husky acepta `feat/…`. No usar `feature/…`.

**Aceptación:** `git branch --show-current` → `feat/ui-refresh`.

### T0.4 Skills

```powershell
npm run skills:install
```

Leer completo `.agents/skills/frontend-design/SKILL.md` antes de tocar UI (lo exige AGENTS.md). Consultar también `ui-taste`, `modern-web-guidance`, `vercel-react-best-practices` y `web-design-guidelines` cuando aplique.

**Aceptación:** las cinco skills están restauradas y el `SKILL.md` de frontend-design fue leído.

### T0.5 Línea base

```powershell
npm run format:check
npm run lint
npm run typecheck
npm test
npm run build
npx playwright install chromium firefox webkit
npm run test:e2e
```

Guardar capturas base en `docs/screenshots/` (ya existen) y anotar resultados.

**Aceptación:** todo verde antes de cambiar una línea. Si algo falla, documentarlo y no avanzar.

### T0.6 Registro

Agregar en la sección 14 la fecha, commit base y resultado de la línea base.

---

## 5. Sistema visual objetivo

### 5.1 Tokens y superficies

Mantener `lake.*`. Agregar solo derivados por opacidad, no colores nuevos:

- Fondo de página: gradiente noche muy leve.
- Paneles: `bg-lake-surface`, borde `lake-mist/15`, hover `lake-mist/40`, radio 20 px.
- Highlight interior: `box-shadow: inset 0 1px 0 rgba(255,255,255,.04)`.
- Chips: `rounded-full border border-lake-mist/20 px-3 py-1 text-xs text-lake-muted`.
- Hairlines: `lake-mist/15`; acento durazno solo en acciones/estado activo.
- Sombra suave opcional: `0 24px 60px -40px rgba(0,0,0,.9)`.

Gradiente de fondo sugerido (CSS, no Tailwind):

```css
body {
  background:
    radial-gradient(1200px 700px at 85% -10%, rgba(255, 175, 140, 0.055), transparent 60%),
    linear-gradient(180deg, #0d1620 0%, #101923 26%, #101923 72%, #0e1620 100%);
}
```

### 5.2 Tipografía

- `h2`: `clamp(2.25rem, 4vw, 3.25rem)`.
- Cuerpo: `1.0625rem` (17 px), `line-height: 1.7`, medida 62–68 ch.
- Lead de About: `clamp(1.4rem, 2.2vw, 1.8rem)`, `line-height: 1.4`.
- Fechas/índices: Sora con `font-variant-numeric: tabular-nums`.
- No cambiar el tracking global de títulos; si un `h3` pequeño queda demasiado apretado, ajustar solo ese tamaño.

### 5.3 Reglas de sección

Reemplazar la línea plana por un degradado:

```css
.section-heading div {
  height: 1px;
  background: linear-gradient(90deg, rgba(186, 198, 210, 0.35), rgba(186, 198, 210, 0.06));
}
```

Sin labels decorativos.

### 5.4 Movimiento

- Parallax del hero: mantener, máximo 18–26 px, solo `transform`.
- Reveals: 8 px / 0.35 s / stagger 60–80 ms, solo si hay JS y no hay reduced motion.
- Cabaña: respiración 5 s + nivel RMS; desactivar con reduced motion.
- Cards: hairline superior que se dibuja; flecha +2 px. Imagen quieta.
- Nav: transición de fondo/blur; progreso sin animación bajo reduced motion.
- Nada de partículas.

### 5.5 Componentes nuevos

| Componente                     | Rol                                                                |
| ------------------------------ | ------------------------------------------------------------------ |
| `components/AudioProvider.tsx` | `<audio>` único, estado, error, duración, nivel RMS, Media Session |
| `hooks/useAudio.ts`            | Consumir el contexto                                               |
| `components/PlayerDeck.tsx`    | Player grande del hero con track, tiempo y barras                  |
| `components/PlayerChip.tsx`    | Player compacto del navbar y del drawer                            |
| `components/RidgeProgress.tsx` | Silueta de progreso de scroll (SVG)                                |
| `components/Reveal.tsx`        | Entrada accesible por IntersectionObserver                         |
| `hooks/useLocalTime.ts`        | Hora de San Juan, client-only                                      |
| `hooks/useScrollProgress.ts`   | Progreso 0..1 con rAF                                              |

---

## 6. Especificación de UI por sección

### 6.1 Navbar

```text
┌──────────────────────────────────────────────────────────────────────┐
│ [isotipo] Matias Arias   Inicio  Sobre mí  Experiencia  Proyectos  Contacto │
│                                            [▮▮▮ Retro Evenings]  EN│ES │
└──────────────────────────────────────────────────────────────────────┘
  ~~~~~~~~~~~ cordillera de progreso ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
```

- Isotipo: `/favicon.svg` 28–32 px, `alt=""`, dentro de un link a `#home` con `aria-label` (`navigation.brandLabel`).
- Wordmark: “Matias Arias” en Sora 600, 15 px. En móvil puede ocultarse el texto y quedar el isotipo.
- Altura 64 px; `scroll-padding-top: 4rem` se mantiene.
- Estado inicial: `bg-gradient-to-b from-lake-ink/80 to-transparent`, borde transparente.
- Estado scrolled (`scrollY > 8`): `bg-lake-ink/80 backdrop-blur-md border-b border-lake-mist/15`.
- Links desktop: `nav-items` actual; activo con `aria-current="location"` y subrayado durazno.
- Derecha desktop: `PlayerChip` + `LanguageSwitcher`.
- Móvil: `PlayerChip` compacto + botón menú. El `LanguageSwitcher` del navbar se oculta (`hidden md:inline-flex`) y aparece dentro del drawer.
- `RidgeProgress` absoluto al borde inferior, `aria-hidden`, 2 px, `stroke` mist/40 con tramo durazno según progreso.
- Drawer: isotipo + nombre; `PlayerChip` grande; links; `LanguageSwitcher`; redes; todo dentro de `100dvh` scrolleable. Mantener backdrop, Escape, bloqueo de `body`, restauración de scroll.
- Foco al cerrar:
  - Escape / botón / backdrop → enfocar el trigger.
  - Link → no enfocar el trigger; enfocar la sección destino (`tabIndex={-1}`) con `preventScroll` después del cierre.
- Icono del trigger: `AiOutlineMenu` / `AiOutlineClose`.
- `aria-controls` siempre presente; `aria-expanded` correcto.

### 6.2 Hero

```text
SAN JUAN, ARGENTINA · 21:40        ● Abierto a roles remotos
Matias Arias
Software Engineer
intro...
[Ver experiencia ↓]   [Contactarme ↗]

[GitHub] [LinkedIn] [Email]    ┌──────────────────────────────┐
                               │ ▶  Retro Evenings   Lofi     │
                               │    ▮▮▮▮▮▮  01:24 / 03:32     │
                               └──────────────────────────────┘
```

- Mantener `Landscape` y el encuadre.
- Fila superior: location + hora local (client-only) + chip de disponibilidad.
- H1, rol, intro, CTAs actuales.
- Consola inferior: redes (44 px) + `PlayerDeck`.
- `PlayerDeck`: botón play/pausa, eyebrow (“Música de fondo” / “Reproduciendo”), título “Retro Evenings”, meta “Lofi desde Punta Negra”, tiempo `m:ss / m:ss`, barras.
- `aria-label` del botón: `music.play` / `music.pause`; **sin** `aria-pressed`; usar `data-playing` para CSS.
- Error de audio: texto visible bajo el deck + `role="status"` único en el provider.
- Cabaña: `.scene[data-playing="true"] .cabin-light` con `animation: breathe 5s ease-in-out infinite`; `--audio-level` (0..1) para `filter: brightness(calc(1 + var(--audio-level) * .18))`. Fallback estático si no hay `AudioContext` o reduced motion.
- Hora local: `Intl.DateTimeFormat(locale, { timeZone: "America/Argentina/San_Juan", hour: "2-digit", minute: "2-digit", hour12: false })`; renderizar `""` hasta montar para evitar hydration mismatch.
- Media Session: `navigator.mediaSession.metadata = new MediaMetadata({ title: "Retro Evenings", artist: "Matias Arias", album: "Punta Negra LOFI", artwork: [...] })`; handlers play/pause.
- En móvil, el deck ocupa el ancho y las redes quedan en fila.

### 6.3 About

```text
Sobre mí ─────────────────────────────────────────────────
[Lead grande, 2–3 líneas]
[Párrafo de contexto]

Base: San Juan, Argentina   Disponibilidad: Remoto   Enfoque: Frontend · Accesibilidad

01  Arquitectura y desarrollo        02  Accesibilidad y calidad
    …                                    …

── Desarrollo con agentes de IA ──────────────────────────
[workflow]                           [ejemplo + link]
[Claude Code] [Codex] [OpenCode] [Copilot] [Devin]
Explorar → Especificar → Planificar → Verificar
```

- Lead + párrafo en una columna; ficha de datos a la derecha (solo datos existentes: base, disponibilidad remota, enfoque frontend/accesibilidad).
- Highlights como ficha numerada; mantener `h3`.
- Bloque de agentes: título `h3`, dos columnas (workflow/contexto y ejemplo/link), chips de herramientas y tira de 4 pasos.
- Chips y pasos salen de `about.agents.tools` / `about.agents.steps` en el content, no hardcodeados.
- Reveals para lead, highlights y bloque de agentes; sin ocultar contenido sin JS.

### 6.4 Experiencia

```text
Experiencia ──────────────────────────────────────────────
●  Santander Tecnología Argentina
│
├─ Software Engineer                         SEP 2023 – JUN 2026
│   • logro…
│   • logro…
│   [Next.js] [React] [Node.js] [NestJS] …
│
├─ Software Engineer                         MAR 2023 – SEP 2023
│   • …
│
●  Nodos Hub
└─ Frontend Developer                        AGO 2022 – OCT 2022
    • …
```

- Contenedor `.timeline` con rail vertical (`::before`) y nodo por empresa (`.timeline-node`).
- Cada empresa: `<article>` con `h3`; roles con `h4`; fechas en un rail a la derecha en desktop, debajo en móvil.
- Logros: `<ul>` con `aria-label` (`experience.highlightsLabel` si se agrega; si no, dejar el `ul` actual) y marcador durazno/mist.
- Tecnologías: `<ul className="chips">` con `<li>`; `aria-label={experience.technologiesLabel}`.
- Sin panel contenedor gigante; sin celdas vacías; sin `<details>`.
- Rail responsive: 1 px en `lake-mist/20`; nodo 8–10 px durazno; contenido con padding-left 28–36 px.
- Fechas: `font-variant-numeric: tabular-nums`; no parsear ni recalcular duraciones.

### 6.5 Proyectos

```text
Proyectos ────────────────────────────────────────────────
[ Cuadrícula | Lista ]

┌────────────────────────────────────────────────────────┐
│ [Radio Atlas 56%]  │ 01 · DESTACADO                   │
│                    │ Radio Atlas                       │
│                    │ descripción                       │
│                    │ [chips]                           │
│                    │ GitHub                 Ver proyecto ↗│
└────────────────────────────────────────────────────────┘

┌──────────────────┐ ┌──────────────────┐ ┌──────────────────┐
│ 02            ↗  │ │ 03            ↗  │ │ 04            ↗  │
│ [captura 4:3]    │ │ …                │ │ …                │
│ Título           │ │                  │ │                  │
│ descripción      │ │                  │ │                  │
│ [chips]          │ │                  │ │                  │
│ GitHub  Ver ↗    │ │                  │ │                  │
└──────────────────┘ └──────────────────┘ └──────────────────┘
```

- `projects` sigue saliendo de `data/projectsData.ts`; copy de `portfolioContent`.
- Índice por orden de display: `01`…`07`; el destacado es `01`.
- Destacado: `lg:col-span-3`, `lg:grid lg:grid-cols-[56%_1fr]`; imagen sin zoom; `mobileImage` se mantiene si existe.
- Secundarios: `md:grid-cols-2 lg:grid-cols-3 gap-6`; imagen `aspect-[4/3]` o `aspect-video` consistente; `object-cover object-top`.
- Card: índice arriba (overlay o fila), título, descripción, chips, footer con GitHub y deploy.
- Hover/focus: borde `lake-mist/40`, hairline durazno superior que se dibuja, flecha +2 px. Imagen `transform: none`.
- Chips: máximo visual razonable; permitir wrap; no truncar tecnologías importantes.
- Toggle: `role="group"` con `aria-label`; dos botones `aria-pressed`; iconos de grilla/lista; estado local `useState<"grid"|"list">` (default grid, sin localStorage para evitar hydration).
- Vista lista: cada proyecto sigue siendo `<article>` (para no romper `#projects article` count), con índice, título, descripción, chips y links en filas. Anclas `#project-N` y `tabIndex={-1}` se mantienen.
- `sizes`:
  - Destacado: `(max-width: 1023px) 100vw, (max-width: 1152px) 56vw, 600px`.
  - Secundarios: `(max-width: 767px) 100vw, (max-width: 1023px) 50vw, (max-width: 1152px) 33vw, 360px`.
- `#project-7 a` último debe seguir apuntando al deploy localizado.
- El link “Ver Portfolio interactivo” de About debe seguir funcionando y enfocando `#project-1`.

### 6.6 Contacto

```text
Contacto ─────────────────────────────────────────────────
Trabajemos juntos
intro…
● Abierto a roles remotos      San Juan, Argentina · 21:40 (UTC−3)

┌────────────────────────────────────────────────────────┐
│ Email                                                  │
│ maticarlosarias@gmail.com                    [Copiar]  │
│ [Escribime ↗]                                          │
│ ─────────────────────────────────────────────────────  │
│ LinkedIn   /in/matiasarias27                      ↗    │
│ GitHub     /matiarias                             ↗    │
│ ~~~~~~~~ horizonte de cordillera ~~~~~~~~~~~~~~~~~~    │
└────────────────────────────────────────────────────────┘
```

- Un solo `.postcard.panel` con dos columnas en `lg` (email/acciones + perfiles), una en móvil.
- Email: `<p className="address select-all">`; `mailto` en el CTA “Escribime”; botón “Copiar email” independiente.
- Estado de copiado: `role="status"`, `aria-live="polite"`, morph del botón a “Email copiado” + check; limpiar a los 3 s; en error, mensaje persistente.
- Perfiles: `<a className="profile-row">` con icono, nombre, handle y flecha; `aria-label` incluye el nombre; mantener `target="_blank" rel="noreferrer"`.
- Horizonte: un solo SVG ancho (`viewBox="0 0 1200 94"`, `preserveAspectRatio="none"`), `aria-hidden`, detrás del contenido; hover/focus-within sube 3 px y opacidad 0.85; reduced motion sin transform.
- Chips de disponibilidad/hora arriba.
- `UTC−3` se mantiene; la hora local es client-only.
- El email sigue siendo seleccionable si falla el clipboard.

### 6.7 Footer

- Borde superior con degradado/horizonte sutil.
- Nombre/rol, “San Juan, Argentina · UTC−3” + hora local, “Inicio ↑”, © año.
- Sin tercer player; el chip del navbar alcanza.

---

## 7. Copy e i18n (cadenas exactas)

Agregar a `types/index.ts` y a `data/portfolioContent.ts` en **ambos** locales.

### 7.1 Tipos

```ts
music: {
  play: string;
  pause: string;
  error: string;
  nowPlaying: string;
  paused: string;
  trackTitle: string;
  trackMeta: string;
};
hero: {
  location: string;
  work: string;
  description: string;
  contactCta: string;
  availability: string;
  localTimeLabel: string;
};
navigation: {
  // …
  brandLabel: string;
};
about: {
  // …
  agents: {
    // …
    toolsLabel: string;
    tools: string[];
    stepsLabel: string;
    steps: string[];
  };
};
experience: {
  // …
  technologiesLabel: string;
};
projects: {
  // …
  featuredLabel: string;
  viewLabel: string;
  viewGrid: string;
  viewList: string;
  technologiesLabel: string;
};
contact: {
  // …
  availability: string;
  localTimeLabel: string;
  profilesLabel: string;
};
```

### 7.2 Inglés

```ts
music: {
  play: "Play background music",
  pause: "Pause background music",
  error: "Music could not be played.",
  nowPlaying: "Now playing",
  paused: "Background music",
  trackTitle: "Retro Evenings",
  trackMeta: "Lofi from Punta Negra",
},
hero: {
  // …
  availability: "Open to remote roles",
  localTimeLabel: "Local time in San Juan",
},
navigation: {
  // …
  brandLabel: "Matias Arias — Home",
},
about: {
  // …
  agents: {
    // …
    toolsLabel: "Tools I work with",
    tools: ["Claude Code", "OpenAI Codex", "OpenCode", "GitHub Copilot", "Devin"],
    stepsLabel: "How I work with agents",
    steps: ["Explore", "Specify", "Plan", "Verify"],
  },
},
experience: {
  // …
  technologiesLabel: "Technologies",
},
projects: {
  // …
  featuredLabel: "Featured",
  viewLabel: "Project view",
  viewGrid: "Grid",
  viewList: "List",
  technologiesLabel: "Technologies",
},
contact: {
  // …
  availability: "Open to remote roles",
  localTimeLabel: "Local time in San Juan",
  profilesLabel: "Profiles",
},
```

### 7.3 Español

```ts
music: {
  play: "Reproducir música de fondo",
  pause: "Pausar música de fondo",
  error: "No se pudo reproducir la música.",
  nowPlaying: "Reproduciendo",
  paused: "Música de fondo",
  trackTitle: "Retro Evenings",
  trackMeta: "Lofi desde Punta Negra",
},
hero: {
  // …
  availability: "Abierto a roles remotos",
  localTimeLabel: "Hora local en San Juan",
},
navigation: {
  // …
  brandLabel: "Matias Arias — Inicio",
},
about: {
  // …
  agents: {
    // …
    toolsLabel: "Herramientas con las que trabajo",
    tools: ["Claude Code", "OpenAI Codex", "OpenCode", "GitHub Copilot", "Devin"],
    stepsLabel: "Cómo trabajo con agentes",
    steps: ["Explorar", "Especificar", "Planificar", "Verificar"],
  },
},
experience: {
  // …
  technologiesLabel: "Tecnologías",
},
projects: {
  // …
  featuredLabel: "Destacado",
  viewLabel: "Vista de proyectos",
  viewGrid: "Cuadrícula",
  viewList: "Lista",
  technologiesLabel: "Tecnologías",
},
contact: {
  // …
  availability: "Abierto a roles remotos",
  localTimeLabel: "Hora local en San Juan",
  profilesLabel: "Perfiles",
},
```

> No duplicar claves. Mantener el orden y el formato de Prettier.

---

## 8. Plan de implementación por etapas

### Etapa 1 — Fundación de audio + Navbar

#### T1.1 `AudioProvider` + `useAudio`

Archivos: `components/AudioProvider.tsx` (nuevo), `hooks/useAudio.ts` (nuevo), `types/index.ts`.

API:

```ts
type AudioContextValue = {
  playing: boolean;
  error: string;
  duration: number;
  currentTime: number;
  level: number; // 0..1, solo referencia; el CSS usa --audio-level
  toggle: () => Promise<void>;
  audioRef: React.RefObject<HTMLAudioElement>;
};
```

Implementación:

- `<audio ref loop preload="none" src="/assets/audio/retro-evenings.mp3" />`.
- `toggle()`: si `playing` → `pause()`; si no → `play()` con try/catch y `setError`.
- `onPlay`/`onPause`/`onTimeUpdate`/`onLoadedMetadata`/`onError` actualizan estado.
- `duration` y `currentTime` en segundos; formatear en el player.
- `error` se limpia al reintentar.
- `aria-live` único en el provider (`#audio-status`).
- `mediaSession` metadata + handlers `play`/`pause`/`seekbackward`/`seekforward` (si se implementan).
- `useAudio` lanza error si se usa fuera del provider.

**Aceptación:** el audio se reproduce/pausa desde un botón de prueba; el estado es único; no hay `<audio>` duplicados.

#### T1.2 Mover el audio a `_app`

- Envolver `<Component>` con `<AudioProvider>` en `pages/_app.tsx`.
- `Hero` deja de tener estado local `playing`; usa `useAudio`.
- `MusicBar` se reemplaza por `PlayerDeck` (T1.4); eliminar el `<audio>` de ahí.
- Asegurar que el provider no rompa SSR (`useEffect` para APIs del browser).

**Aceptación:** un solo `<audio>` en el DOM; la reproducción sigue al hacer scroll; sin errores de hidratación.

#### T1.3 Persistencia al cambiar idioma

- Probar: play en `/`, cambiar a EN, verificar que `audio.paused === false` y que el chip sigue en estado playing.
- Si Next remonta `_app` (no debería), mover el elemento `<audio>` a un portal fuera del árbol de la página o usar un `key` estable.

**Aceptación:** e2e nuevo “music survives locale change” en verde.

#### T1.4 `PlayerDeck` + `PlayerChip`

Archivos: `components/PlayerDeck.tsx`, `components/PlayerChip.tsx`, `styles/globals.css`.

- `PlayerDeck`: botón 44 px, icono play/pausa, eyebrow, título, meta, tiempo, barras. `data-playing`.
- `PlayerChip`: variante compacta para navbar (icono + barras + título en `md+`) y drawer (fila completa).
- Ambos consumen `useAudio`; no crean `<audio>`.
- Labels: `music.play`/`music.pause`; sin `aria-pressed`.
- Formato de tiempo: `m:ss`; si `duration` es 0, ocultar el tiempo.
- CSS de barras: `animation-play-state` solo cuando `data-playing="true"`; reduced motion sin animación.

**Aceptación:** los tres controles (hero, navbar, drawer) reflejan el mismo estado.

#### T1.5 Navbar con marca y transparencia

Archivos: `components/NavBar.tsx`, `styles/globals.css`, `pages/index.tsx` (si hace falta).

- Isotipo `/favicon.svg` + wordmark; link a `#home`; `aria-label={navigation.brandLabel}`.
- `scrolled` state con listener pasivo; clases condicionales.
- Scrim superior para contraste.
- Mantener `max-w-6xl`, `px-5 md:px-10`, altura 64 px.
- No romper el scroll spy ni el drawer.

**Aceptación:** el hero se ve a través del navbar al inicio; al scrollear hay blur y borde; axe sin violaciones de contraste.

#### T1.6 `RidgeProgress`

Archivos: `components/RidgeProgress.tsx` (nuevo), `hooks/useScrollProgress.ts` (nuevo), `NavBar.tsx`, CSS.

- SVG `viewBox="0 0 1200 10"`, `pathLength="1"`, `strokeDasharray="1"`, `strokeDashoffset={1 - progress}`.
- `aria-hidden="true"`, `pointer-events: none`.
- rAF + `passive` scroll; cleanup.
- Reduced motion: el progreso se actualiza sin transición.

**Aceptación:** el trazo avanza de 0 a 1 con el scroll; no genera jank; sin impacto en a11y.

#### T1.7 Drawer

- Marca arriba; `PlayerChip` variante drawer; links; `LanguageSwitcher` dentro; redes.
- `LanguageSwitcher` del navbar: `hidden md:inline-flex`; dentro del drawer en móvil.
- Motivo de cierre (`escape` | `button` | `backdrop` | `link`).
- Cleanup: enfocar trigger solo si el motivo no es `link`; si es `link`, enfocar el destino.
- Icono menú/cerrar correcto.
- Mantener bloqueo de `body`, `100dvh`, scroll interno, `Escape`, backdrop.

**Aceptación:** los e2e existentes de menú pasan; nuevo test de foco al link.

#### T1.8 Tests Etapa 1

- Unit: `AudioProvider` toggle con `HTMLMediaElement` mockeado; `formatTime`.
- e2e: play/pausa, persistencia de idioma, navbar marca, drawer idioma, foco.
- axe en `/` y `/en`, 390 y 1360.

**Cierre de etapa:** `npm run format:check && npm run lint && npm run typecheck && npm test && npm run build && npm run test:e2e`.

---

### Etapa 2 — Hero

#### T2.1 Layout

- Fila superior: location + hora + chip de disponibilidad.
- H1/rol/intro/CTAs sin cambios de copy.
- Consola inferior: redes + `PlayerDeck`.
- Mantener `min-height: 100svh` y el panorama.
- Revisar `@media (max-width: 900px)` y `440px/360px`.

#### T2.2 Hora local

- `hooks/useLocalTime.ts`: `useState("")` + `useEffect` con `Intl.DateTimeFormat`.
- Mostrar `21:40` con `aria-label={hero.localTimeLabel}`; no renderizar en SSR.
- Evitar layout shift: contenedor con `min-width` o `font-variant-numeric`.

#### T2.3 Cabaña + RMS

- Provider: crear `AudioContext` en el primer `play()` exitoso; `createMediaElementSource`; `AnalyserNode`; conectar a `destination`; rAF con `getByteTimeDomainData`; RMS → `document.documentElement.style.setProperty("--audio-level", String(level))`; throttle ~20 fps.
- Fallback: si falla, dejar `--audio-level: 0` y usar la animación CSS de respiración.
- `Landscape`: `data-playing` ya existe; agregar `data-level` o usar la variable CSS.
- CSS: `breathe` 5 s; `filter: brightness(calc(1 + var(--audio-level, 0) * .18))`.
- Reduced motion: sin animación ni rAF; opacidad 1 al reproducir.

#### T2.4 Media Session

- `navigator.mediaSession.metadata` con título/artista/álbum/artwork (`/assets/andes-small.webp` o social card).
- Handlers `play`/`pause`.
- Guardar `typeof navigator !== "undefined"`.

#### T2.5 Responsive + reduced motion

- 320/375/768/1024/1440/1920 sin overflow.
- Deck full width en móvil; redes en fila.
- Reduced motion: sin breathing, sin parallax, sin transiciones; contenido visible.

#### T2.6 Tests

- Cabin: `data-playing` y opacidad > 0.5 (no comparar 1 exacto si hay animación; o usar reduced motion).
- Player: play/pausa, tiempo, error simulado.
- Sin JS: hero visible.

---

### Etapa 3 — Experiencia

#### T3.1 Timeline

- Reemplazar el `panel` por `.timeline`.
- `<article>` por empresa; `h3`; roles `h4`; fechas; logros; chips.
- Mantener el agrupado por `company` y el orden.
- No usar `<details>`.

#### T3.2 Chips

- `<ul className="chips" aria-label={experience.technologiesLabel}>` con `<li>` por skill.
- CSS: wrap, gap 6–8 px, texto 12–13 px, borde mist/20.
- No convertir los highlights en `<li>` de chips.

#### T3.3 Responsive

- Rail a la izquierda; en desktop fechas a la derecha del encabezado; en móvil debajo.
- Padding-left consistente; sin overflow.
- Reveals por empresa (opcional).

#### T3.4 Tests

- Actualizar `test/portfolio.test.tsx`: el conteo de `listitem` ahora incluye chips. Scopear el `<ul>` de logros por `aria-label` o por clase; verificar 8 highlights.
- Mantener 1 heading Santander y 2 “Software Engineer”.
- axe sin violaciones.

---

### Etapa 4 — Proyectos

#### T4.1 Destacado

- `article` con `id="project-7"`, `tabIndex={-1}`.
- `lg:grid lg:grid-cols-[56%_1fr]`; imagen sin zoom; contenido centrado.
- Índice `01` + `projects.featuredLabel`.
- Chips + links.

#### T4.2 Grilla

- `md:grid-cols-2 lg:grid-cols-3`; destacado `lg:col-span-3`.
- Índices 02–07.
- Imagen `aspect-[4/3]` (o `aspect-video` uniforme); `object-cover object-top`.
- Card hover/focus con hairline; flecha.
- `sizes` nuevos.

#### T4.3 Toggle

- `role="group" aria-label={projects.viewLabel}`; botones `aria-pressed`.
- Iconos `BsGrid3X3Gap` / `BsListUl` (react-icons/bs) o similar.
- `useState<"grid"|"list">`; default `"grid"`.
- Vista lista: `<article>` por proyecto con índice, título, descripción, chips, links; sin imágenes para aligerar.
- Mantener `#project-N`, `tabIndex`, orden y `h3`.
- No persistir en localStorage (evita hydration mismatch).

#### T4.4 Anclas y foco

- El link de About a `#project-1` debe enfocar el article (test existente).
- `scroll-margin-top` suficiente.
- En vista lista, el foco y el ancla siguen funcionando.

#### T4.5 Tests

- `#projects article` = 7 en ambas vistas.
- `#project-7 a` último = deploy localizado.
- Toggle cambia `aria-pressed` y la estructura sin perder artículos.
- axe en ambas vistas.
- Imágenes con `transform: none` en hover.

---

### Etapa 5 — Contacto + Footer

#### T5.1 Postal

- Un `.postcard.panel`; grid `lg:grid-cols-[1.15fr_.85fr]`.
- Columna izquierda: “Email”, dirección grande, CTA “Escribime”, botón “Copiar email”, estado.
- Columna derecha: filas LinkedIn/GitHub.
- Chips de disponibilidad/hora arriba.
- Mantener `mailto` y copy independientes.
- Estado de copiado con `role="status"`; sin posicionamiento absoluto que tape contenido; reservar altura.

#### T5.2 Filas de perfiles

- `<a className="profile-row">` con icono, nombre, handle, flecha.
- `target="_blank" rel="noreferrer"`.
- Hover/focus: borde/underline; sin mover la fila.

#### T5.3 Horizonte

- Un SVG ancho; paths del ridge actual combinados.
- `position: absolute; inset: auto 0 0; z-index: -1; pointer-events: none`.
- Hover/focus-within: `translateY(-3px) scale(1.02)` y opacidad 0.85; reduced motion sin transform.
- No usar tres ventanas.

#### T5.4 Footer

- Horizonte/degradado superior.
- Nombre/rol, ubicación/UTC−3 + hora local, “Inicio ↑”, © año.
- Sin player extra.

#### T5.5 Tests

- Actualizar e2e: `.contact-card` → `.postcard`; verificar 2 perfiles.
- Copiado y error de clipboard (unit) siguen.
- Links LinkedIn/GitHub.
- axe.

---

### Etapa 6 — About + sistema global

#### T6.1 About editorial

- Lead + párrafo; ficha de datos (base, disponibilidad, enfoque).
- Highlights numerados; `h3`.
- Mantener todo el copy existente.

#### T6.2 Agentes

- Chips desde `about.agents.tools`.
- Tira de pasos desde `about.agents.steps`.
- Dos columnas workflow/contexto + ejemplo/link.
- `h3` y orden de lectura correcto.

#### T6.3 Global

- Gradiente de fondo.
- Reglas de sección con degradado.
- Chips unificados.
- Tipografía (h2, cuerpo, lead).
- Highlight interior en paneles.
- Revisar que no haya `panel` con celdas vacías.

#### T6.4 Reveals

- `components/Reveal.tsx` con IntersectionObserver.
- Clase `.js` en `<html>` desde `_document` (script inline mínimo) para que sin JS el contenido sea visible.
- `.js .reveal { opacity: 0; transform: translateY(8px) }`; `.is-visible` vuelve a 1/0.
- Fallback: si no hay `IntersectionObserver`, visible.
- Reduced motion: sin ocultar.
- Stagger opcional por índice.

#### T6.5 Tests

- About headings y textos.
- Sin JS: `#contact` opacidad 1 y headings visibles.
- axe.

---

### Etapa 7 — Calidad y cierre

#### T7.1 A11y

- axe en `/` y `/en`, 390 y 1360.
- Manual: teclado completo, foco visible, drawer, player, copy, toggle, zoom 200 %, pinch zoom, reduced motion.
- Verificar contraste de chips, navbar transparente y texto sobre imagen.

#### T7.2 Tests

- Unit: provider, time format, contact copy, experience counts, projects copy.
- e2e: locale/anchors, mobile keyboard/scroll lock, music, responsive/reduced motion, no-JS, contact, about link, SEO, new player persistence, new focus flow, grid/list.
- Actualizar selectores afectados.

#### T7.3 Docs

- README: nueva UI, player persistente, grid/list, hora local, política de touch-action, capturas.
- DESIGN.md: timeline, postal, chips, player, ridge progress; ajustar “animar solo la cordillera en Contacto” (la cordillera sigue siendo la única animación de Contact; el resto son estados).
- AGENTS.md: quitar “sin pellizco”, documentar `AudioProvider`, `PlayerDeck`, `PlayerChip`, `Reveal`, toggle, foco del drawer, cinco skills.
- CLAUDE.md: “five guides”.
- Verificar que README/AGENTS no se contradigan.

#### T7.4 Capturas

- Desktop ES/EN: home, about, experience, projects grid, projects list, contact.
- Mobile ES/EN: home, menu, projects, contact.
- Estados: playing/paused, copy success/error.
- Guardar en `docs/screenshots/` con nombres claros y alt.

#### T7.5 Verificación final

```powershell
npm run format:check
npm run lint
npm run typecheck
npm test
npm run build
npm run test:e2e
npm audit --package-lock-only --include=dev --audit-level=high
```

#### T7.6 PR

- Usar `.github/pull_request_template.md`.
- Objetivo, cambios, decisiones, docs, verificación, resultados, limitaciones, rollback.
- Enlazar CI del commit vigente.
- Capturas desktop/mobile.
- Plan de rollback: revertir el merge o `git revert` de los commits de la branch.

---

## 9. Estrategia de commits

Commits pequeños, en orden:

1. `refactor: move audio playback into a shared provider`
2. `feat: add persistent music player and brand navigation`
3. `feat: recompose the hero around the night broadcast`
4. `feat: turn experience into a timeline`
5. `feat: rebuild projects as a featured sleeve and crate grid`
6. `feat: add a list view for projects`
7. `feat: turn contact into a single postcard`
8. `feat: refine about and the global visual system`
9. `test: cover the new player, views and focus flow`
10. `docs: document the refreshed interface`

Antes de cada push: `npm run format:check`. El hook de pre-commit formatea staged. Revisar README/AGENTS contra el diff.

---

## 10. Riesgos y mitigaciones

| Riesgo                                | Mitigación                                                                    |
| ------------------------------------- | ----------------------------------------------------------------------------- |
| `AudioContext` bloqueado o silenciado | Crear tras gesto; conectar `MediaElementSource` a `destination`; fallback CSS |
| Safari/iOS                            | Probar; usar `webkitAudioContext`; no autoplay                                |
| Hydration mismatch por hora           | Renderizar solo tras montar                                                   |
| Contraste del navbar transparente     | Scrim + axe                                                                   |
| Reveals ocultan contenido             | Clase `.js` + fallback + no ocultar con reduced motion                        |
| Tests rotos por selectores            | Actualizar en la misma etapa; scopear players                                 |
| Chips como `<li>` alteran conteos     | Scopear el `<ul>` de logros en el test                                        |
| Toggle rompe anclas                   | Mantener `<article id>` y `tabIndex` en ambas vistas                          |
| 3 columnas con textos largos          | Wrap de chips; `min-w-0`; probar 320 px                                       |
| Analizador costoso                    | Throttle ~20 fps; cancelar al pausar                                          |
| Husky en Windows                      | Ya configurado; usar Git Bash bundled                                         |
| Branch hook                           | `feat/ui-refresh` cumple                                                      |

---

## 11. Criterios de aceptación globales

- [ ] La esencia se reconoce: paisaje, cabaña, música, calma.
- [ ] La música se descubre y sigue sonando al navegar/cambiar idioma.
- [ ] El navbar tiene marca y no rompe la inmersión.
- [ ] Experience se escanea en < 10 s y muestra todos los logros.
- [ ] Projects diferencia el destacado y permite grid/lista.
- [ ] Contact convierte el email en la acción principal.
- [ ] About explica los agentes con claridad.
- [ ] ES/EN completos, sin textos hardcodeados.
- [ ] Sin JS: contenido visible.
- [ ] axe 0 violaciones; teclado, foco, zoom y reduced motion OK.
- [ ] `format:check`, `lint`, `typecheck`, `test`, `build`, `test:e2e`, `audit` en verde.
- [ ] README/DESIGN/AGENTS/CLAUDE actualizados.
- [ ] Capturas actualizadas.

---

## 12. Comandos de verificación (copiar/pegar)

```powershell
npm run format:check
npm run lint
npm run typecheck
npm test
npm run build
npm run test:e2e
npm audit --package-lock-only --include=dev --audit-level=high
```

Playwright:

```powershell
npx playwright install chromium firefox webkit
$env:PLAYWRIGHT_PORT=3100
npm run test:e2e
```

Desarrollo:

```powershell
npm run dev
# http://localhost:3000/ (ES)
# http://localhost:3000/en (EN)
```

---

## 13. Archivos que se van a tocar

```text
pages/_app.tsx
pages/_document.tsx
pages/index.tsx
components/AudioProvider.tsx        (nuevo)
components/PlayerDeck.tsx           (nuevo)
components/PlayerChip.tsx           (nuevo)
components/RidgeProgress.tsx        (nuevo)
components/Reveal.tsx               (nuevo)
components/NavBar.tsx
components/Hero.tsx
components/Landscape.tsx
components/MusicBar.tsx             (reemplazado/eliminado)
components/About.tsx
components/Experience.tsx
components/Projects.tsx
components/Contact.tsx
components/Footer.tsx
components/TitleSections.tsx        (opcional)
hooks/useAudio.ts                   (nuevo)
hooks/useLocalTime.ts               (nuevo)
hooks/useScrollProgress.ts          (nuevo)
data/portfolioContent.ts
types/index.ts
styles/globals.css
tailwind.config.ts                  (solo si hace falta)
test/portfolio.test.tsx
test/audio.test.tsx                 (nuevo)
e2e/portfolio.spec.ts
e2e/accessibility.chromium.spec.ts
README.md
DESIGN.md
AGENTS.md
CLAUDE.md
docs/screenshots/*
```

---

## 14. Registro de progreso

> Agregar una línea por tarea cerrada: fecha · tarea · commit · notas.

```text
2026-12-19 · Plan creado · sin commit · Revisión completa del repo y decisiones D1–D9.
```

---

## 15. Instrucciones para retomar con otro agente

1. Leer este documento completo.
2. Verificar el estado real:
   ```powershell
   git status
   git branch --show-current
   git log --oneline -5
   ```
3. Si no existe la carpeta/repo, ejecutar Etapa 0.
4. Si existe, `npm ci` si falta `node_modules`.
5. Correr la línea base (sección 12). No avanzar si falla.
6. Abrir la sección 1 y buscar la primera tarea sin marcar.
7. Implementar solo esa tarea; respetar invariantes (3.2).
8. Actualizar tests y docs en la misma etapa.
9. Marcar la tarea y registrar fecha/commit/notas.
10. Commit pequeño con el prefijo correspondiente.
11. Al terminar una etapa, correr la verificación completa y actualizar capturas si cambió la UI.

**Nunca**:

- Cambiar el encuadre 2:1 ni las coordenadas de la luz.
- Ocultar logros en acordeones.
- Introducir partículas.
- Mover imágenes en hover/foco.
- Inventar contenido profesional.
- Dejar cadenas solo en un idioma.
- Hacer un commit gigante con toda la UI.

---

## 16. Definición de “terminado”

El refresh está terminado cuando:

- Todas las tareas del tablero están marcadas.
- La verificación completa pasa.
- El PR está abierto con evidencia y CI verde.
- README, DESIGN, AGENTS y CLAUDE reflejan la UI nueva.
- Las capturas ES/EN desktop/mobile están actualizadas.
- El dueño revisó el prototipo en local y aprobó el resultado.## 12. Comandos de verificación (copiar/pegar)

```powershell
npm run format:check
npm run lint
npm run typecheck
npm test
npm run build
npm run test:e2e
npm audit --package-lock-only --include=dev --audit-level=high
```

Playwright:

```powershell
npx playwright install chromium firefox webkit
$env:PLAYWRIGHT_PORT=3100
npm run test:e2e
```

Desarrollo:

```powershell
npm run dev
# http://localhost:3000/ (ES)
# http://localhost:3000/en (EN)
```

---

## 13. Archivos que se van a tocar

```text
pages/_app.tsx
pages/_document.tsx
pages/index.tsx
components/AudioProvider.tsx        (nuevo)
components/PlayerDeck.tsx           (nuevo)
components/PlayerChip.tsx           (nuevo)
components/RidgeProgress.tsx        (nuevo)
components/Reveal.tsx               (nuevo)
components/NavBar.tsx
components/Hero.tsx
components/Landscape.tsx
components/MusicBar.tsx             (reemplazado/eliminado)
components/About.tsx
components/Experience.tsx
components/Projects.tsx
components/Contact.tsx
components/Footer.tsx
components/TitleSections.tsx        (opcional)
hooks/useAudio.ts                   (nuevo)
hooks/useLocalTime.ts               (nuevo)
hooks/useScrollProgress.ts          (nuevo)
data/portfolioContent.ts
types/index.ts
styles/globals.css
tailwind.config.ts                  (solo si hace falta)
test/portfolio.test.tsx
test/audio.test.tsx                 (nuevo)
e2e/portfolio.spec.ts
e2e/accessibility.chromium.spec.ts
README.md
DESIGN.md
AGENTS.md
CLAUDE.md
docs/screenshots/*
```

---

## 14. Registro de progreso

> Agregar una línea por tarea cerrada: fecha · tarea · commit · notas.

```text
2026-12-19 · Plan creado · sin commit · Revisión completa del repo y decisiones D1–D9.
```

---

## 15. Instrucciones para retomar con otro agente

1. Leer este documento completo.
2. Verificar el estado real:
   ```powershell
   git status
   git branch --show-current
   git log --oneline -5
   ```
3. Si no existe la carpeta/repo, ejecutar Etapa 0.
4. Si existe, `npm ci` si falta `node_modules`.
5. Correr la línea base (sección 12). No avanzar si falla.
6. Abrir la sección 1 y buscar la primera tarea sin marcar.
7. Implementar solo esa tarea; respetar invariantes (3.2).
8. Actualizar tests y docs en la misma etapa.
9. Marcar la tarea y registrar fecha/commit/notas.
10. Commit pequeño con el prefijo correspondiente.
11. Al terminar una etapa, correr la verificación completa y actualizar capturas si cambió la UI.

**Nunca**:

- Cambiar el encuadre 2:1 ni las coordenadas de la luz.
- Ocultar logros en acordeones.
- Introducir partículas.
- Mover imágenes en hover/foco.
- Inventar contenido profesional.
- Dejar cadenas solo en un idioma.
- Hacer un commit gigante con toda la UI.

---

## 16. Definición de “terminado”

El refresh está terminado cuando:

- Todas las tareas del tablero están marcadas.
- La verificación completa pasa.
- El PR está abierto con evidencia y CI verde.
- README, DESIGN, AGENTS y CLAUDE reflejan la UI nueva.
- Las capturas ES/EN desktop/mobile están actualizadas.
- El dueño revisó el prototipo en local y aprobó el resultado.
