import type { PortfolioContent, PortfolioLocale } from "@/types";

export const portfolioContent: Record<PortfolioLocale, PortfolioContent> = {
  en: {
    metadata: {
      title: "Matias Arias | Software Engineer — React, TypeScript, & Next.js",
      description:
        "Explore Radio Atlas and my accessible React, TypeScript and Next.js interfaces. I build services with Node.js and NestJS and use AI agents in my workflow.",
      cardLine: "Accessible interfaces and AI agents",
      imageAlt:
        "Matias Arias | Software Engineer. Accessible interfaces and AI agents. The Andes at dusk in San Juan, Argentina.",
    },
    navigation: {
      primaryLabel: "Primary navigation",
      mobileLabel: "Mobile navigation",
      openMenu: "Open navigation menu",
      closeMenu: "Close navigation menu",
      changeLanguage: "Change language",
      brandLabel: "Matias Arias — Home",
      links: [
        {
          href: "#home",
          label: "Home",
        },
        {
          href: "#about",
          label: "About",
        },
        {
          href: "#experience",
          label: "Experience",
        },
        {
          href: "#projects",
          label: "Projects",
        },
        {
          href: "#contact",
          label: "Contact",
        },
      ],
      skip: "Skip to content",
    },
    social: {
      linkedin: "Visit Matias Arias's LinkedIn profile",
      github: "Visit Matias Arias's GitHub profile",
      email: "Email Matias Arias",
    },
    hero: {
      work: "View experience",
      contactCta: "Get in touch",
      description:
        "I build accessible interfaces with React, TypeScript and Next.js. I develop services with Node.js and NestJS and use AI agents throughout my work.",
      location: "San Juan, Argentina",
      availability: "Open to remote roles",
      localTimeLabel: "Local time in San Juan",
    },
    about: {
      title: "About Me",
      description: [
        "I’m a Software Engineer based in San Juan, Argentina. I specialize in frontend engineering and care about keeping products accessible and easy to maintain as they grow.",
        "I spent over three years on the Investments team at Santander Tecnología Argentina. I worked on web and mobile transactions, from the first designs in Figma to rollout, monitoring and incident resolution in production.",
      ],
      facts: {
        baseLabel: "Based in",
        base: "San Juan, Argentina",
        availabilityLabel: "Availability",
        availability: "Open to remote roles",
        focusLabel: "Focus",
        focus: "Frontend · Accessibility",
      },
      highlights: [
        {
          title: "Architecture and development",
          description:
            "I design reusable components and microfrontends with React, TypeScript and Next.js. I use Node.js and NestJS to build backends for frontends (BFFs) that tailor data to each interface.",
        },
        {
          title: "Accessibility and quality",
          description:
            "I follow WCAG guidelines and test workflows with the NVDA screen reader. I automate unit, integration and end-to-end tests with Jest, Vitest, React Testing Library and Playwright.",
        },
      ],
      agents: {
        title: "Working with AI agents",
        workflow:
          "I work with Claude Code, OpenAI Codex, OpenCode, GitHub Copilot and Devin. Before writing code, I explore technical options, turn requirements into specifications and put together a plan. I coordinate agents and subagents on specific tasks, such as investigating a failure or proposing test cases.",
        context:
          "I write project instructions, use skills to guide specialized tasks and connect agents to tools and sources of context through MCP.",
        example:
          "For Interactive Portfolio, I used OpenCode to plan the initial architecture and Codex to research and implement features. I set up GitHub Actions to run lint, type checks and tests. With Playwright, I verify in three browsers that music keeps playing when a dialog opens and stops when the visitor switches to reading mode. If a check fails, I track down the cause, fix the code and test the flow again.",
        link: "Explore Interactive Portfolio",
        toolsLabel: "Tools I work with",
        tools: ["Claude Code", "OpenAI Codex", "OpenCode", "GitHub Copilot", "Devin"],
        stepsLabel: "How I work with agents",
        steps: ["Explore", "Specify", "Plan", "Verify"],
      },
    },
    experience: {
      title: "Experience",
      technologiesLabel: "Technologies",
      items: {
        "1": {
          position: "Software Engineer",
          startDate: "SEP 2023",
          endDate: "JUN 2026",
          highlights: [
            "I built the mobile Dólar MEP trading flow from scratch with the design team. I owned the frontend, BFF, rollout and production monitoring.",
            "I built External Accounts so customers could buy Dólar MEP with funds from other banks and fintechs. The flow handles thousands of transactions a day.",
            "I replaced legacy Markets and Tenders flows with microfrontends and microservices. Customers can now check prices and daily performance and submit bids in one place.",
            "I developed the frontend and BFF for Voluntary Corporate Events so customers could exchange assets in their portfolios for other investments.",
            "I used Kibana and OpenShift to investigate production incidents, identify root causes and validate fixes with business teams.",
          ],
        },
        "2": {
          position: "Software Engineer",
          startDate: "MAR 2023",
          endDate: "SEP 2023",
          highlights: [
            "I rebuilt the Dólar MEP trading interface for online banking with reusable React components that adapt to different screen sizes.",
            "I improved accessibility for Dólar MEP on web and mobile and for mobile holdings and market screens. I applied WCAG guidelines and verified the flows with NVDA.",
            "I redesigned the mobile investment experience so customers could review holdings, explore the market and trade assets. I also fixed bugs and monitored production incidents.",
          ],
        },
        "3": {
          position: "Frontend Developer",
          startDate: "AUG 2022",
          endDate: "OCT 2022",
          highlights: [
            "I refactored React sign-in and authentication screens to simplify components and improve form validation.",
            "I built responsive landing pages and interfaces for consulting clients with reusable React components and CSS.",
          ],
        },
      },
    },
    projects: {
      title: "Projects",
      githubLabel: "GitHub",
      deployLabel: "View project",
      featuredLabel: "Featured",
      viewLabel: "Project view",
      viewGrid: "Grid",
      viewList: "List",
      technologiesLabel: "Technologies",
      items: {
        "7": {
          title: "Radio Atlas",
          description:
            "Explore cities across the Americas and tune in to local FM stations. Keep listening as you move around the map.",
        },
        "1": {
          title: "Interactive Portfolio",
          description:
            "Explore Tokyo with my cat Paris as the scenery moves in parallax, or switch to reading mode for a motion-free tour.",
        },
        "2": {
          title: "Videoclub App",
          description: "Explore a streaming-inspired movie catalog with data from TMDB.",
        },
        "3": {
          title: "Search Images App",
          description: "Search Pixabay for photos and explore results with infinite scrolling.",
        },
        "4": {
          title: "The Weather App",
          description:
            "Check the weather with data from OpenWeather and photos from Unsplash that change with your search.",
        },
        "5": {
          title: "The New York Times Books App",
          description: "Browse The New York Times bestseller lists by category.",
        },
        "6": {
          title: "Poetry Quotes App",
          description: "Reveal a random poetry quote with an animated transition on each click.",
        },
      },
    },
    contact: {
      title: "Contact",
      email: "Email",
      linkedin: "LinkedIn",
      availability: "Open to remote roles",
      localTimeLabel: "Local time in San Juan",
      profilesLabel: "Profiles",
      copy: "Copy email",
      copied: "Email copied",
      failed: "Select the email and copy it manually.",
      heading: "Let’s work together",
      intro:
        "I’m open to remote Software Engineer roles. If you’re building a team or want to talk about a project, I’d love to hear from you.",
      write: "Email me",
      connect: "View profile",
      code: "View repositories",
      github: "GitHub",
    },
    music: {
      play: "Play background music",
      pause: "Pause background music",
      error: "Music could not be played.",
      nowPlaying: "Now playing",
      paused: "Background music",
      trackTitle: "Retro Evenings",
      trackMeta: "Lofi from Punta Negra",
    },
    role: "Software Engineer",
  },
  es: {
    metadata: {
      title: "Matias Arias | Software Engineer — React, TypeScript y Next.js",
      description:
        "Conocé Radio Atlas y mi trabajo en frontend con React, TypeScript y Next.js. Desarrollo interfaces accesibles y servicios con Node.js, NestJS y agentes de IA.",
      cardLine: "Interfaces accesibles y agentes de IA",
      imageAlt:
        "Matias Arias | Software Engineer. Interfaces accesibles y agentes de IA. Los Andes al atardecer en San Juan, Argentina.",
    },
    navigation: {
      primaryLabel: "Navegación principal",
      mobileLabel: "Navegación móvil",
      openMenu: "Abrir menú de navegación",
      closeMenu: "Cerrar menú de navegación",
      changeLanguage: "Cambiar idioma",
      brandLabel: "Matias Arias — Inicio",
      links: [
        {
          href: "#home",
          label: "Inicio",
        },
        {
          href: "#about",
          label: "Sobre mí",
        },
        {
          href: "#experience",
          label: "Experiencia",
        },
        {
          href: "#projects",
          label: "Proyectos",
        },
        {
          href: "#contact",
          label: "Contacto",
        },
      ],
      skip: "Saltar al contenido",
    },
    social: {
      linkedin: "Visitar el perfil de LinkedIn de Matias Arias",
      github: "Visitar el perfil de GitHub de Matias Arias",
      email: "Enviar un email a Matias Arias",
    },
    hero: {
      work: "Ver experiencia",
      contactCta: "Contactarme",
      description:
        "Creo interfaces accesibles con React, TypeScript y Next.js. Desarrollo servicios con Node.js y NestJS e integro agentes de IA en mi trabajo.",
      location: "San Juan, Argentina",
      availability: "Abierto a roles remotos",
      localTimeLabel: "Hora local en San Juan",
    },
    about: {
      title: "Sobre mí",
      description: [
        "Soy Software Engineer de San Juan, Argentina. Me especializo en frontend y me interesa que los productos sigan siendo accesibles y fáciles de mantener a medida que crecen.",
        "Durante más de tres años trabajé en el equipo de Inversiones de Santander Tecnología Argentina. Desarrollé flujos transaccionales para web y móvil, desde los diseños en Figma hasta el despliegue, el monitoreo y la resolución de incidentes en producción.",
      ],
      facts: {
        baseLabel: "Base",
        base: "San Juan, Argentina",
        availabilityLabel: "Disponibilidad",
        availability: "Abierto a roles remotos",
        focusLabel: "Enfoque",
        focus: "Frontend · Accesibilidad",
      },
      highlights: [
        {
          title: "Arquitectura y desarrollo",
          description:
            "Diseño componentes reutilizables y microfrontends con React, TypeScript y Next.js. Con Node.js y NestJS desarrollo la capa de servicios que adapta los datos a cada interfaz (BFF).",
        },
        {
          title: "Accesibilidad y calidad",
          description:
            "Aplico las pautas WCAG y recorro los flujos con el lector de pantalla NVDA. Automatizo pruebas unitarias, de integración y de extremo a extremo con Jest, Vitest, React Testing Library y Playwright.",
        },
      ],
      agents: {
        title: "Desarrollo con agentes de IA",
        workflow:
          "Trabajo con Claude Code, OpenAI Codex, OpenCode, GitHub Copilot y Devin. Antes de escribir código, investigo alternativas técnicas, convierto los requisitos en especificaciones y preparo un plan. Coordino agentes y subagentes para tareas concretas, como analizar un fallo o proponer casos de prueba.",
        context:
          "Defino instrucciones para cada proyecto, uso skills para guiar tareas especializadas y conecto los agentes con herramientas y fuentes de contexto mediante MCP.",
        example:
          "En el proyecto «Portfolio interactivo» usé OpenCode para definir la arquitectura inicial y Codex para investigar e implementar funcionalidades. Configuré GitHub Actions para ejecutar el linter, verificar los tipos y correr las pruebas. Con Playwright compruebo en tres navegadores que la música siga sonando al abrir un diálogo y se detenga al pasar al modo lectura. Si algo falla, investigo la causa, corrijo el código y vuelvo a probar el recorrido.",
        link: "Ver Portfolio interactivo",
        toolsLabel: "Herramientas con las que trabajo",
        tools: ["Claude Code", "OpenAI Codex", "OpenCode", "GitHub Copilot", "Devin"],
        stepsLabel: "Cómo trabajo con agentes",
        steps: ["Explorar", "Especificar", "Planificar", "Verificar"],
      },
    },
    experience: {
      title: "Experiencia",
      technologiesLabel: "Tecnologías",
      items: {
        "1": {
          position: "Software Engineer",
          startDate: "SEP 2023",
          endDate: "JUN 2026",
          highlights: [
            "Desarrollé desde cero la compra y venta de Dólar MEP en la app de Santander. Trabajé con el equipo de diseño y me encargué del frontend, el BFF, el despliegue y el monitoreo.",
            "Implementé Cuentas Externas para que los clientes pudieran comprar Dólar MEP con fondos de otros bancos y fintechs. El flujo procesa miles de operaciones diarias.",
            "Reemplacé los flujos de Mercados y Licitaciones del monolito por microfrontends y microservicios. Los clientes pueden consultar cotizaciones, ver la variación diaria y operar licitaciones en el mismo recorrido.",
            "Desarrollé el frontend y el BFF de Eventos Corporativos Voluntarios para que los clientes pudieran canjear activos de su cartera por otras inversiones.",
            "Investigué incidentes en producción con Kibana y OpenShift. Analicé registros, identifiqué las causas y validé las correcciones con los equipos de negocio.",
          ],
        },
        "2": {
          position: "Software Engineer",
          startDate: "MAR 2023",
          endDate: "SEP 2023",
          highlights: [
            "Reemplacé la interfaz de compra y venta de Dólar MEP en Home Banking por componentes reutilizables de React que se adaptan al tamaño de pantalla.",
            "Mejoré la accesibilidad de Dólar MEP en web y móvil y de las pantallas de tenencias y mercado de la app. Apliqué las pautas WCAG y validé los recorridos con NVDA.",
            "Rediseñé la experiencia móvil de inversiones para que los clientes pudieran revisar sus tenencias, explorar el mercado y operar. También corregí errores y monitoreé incidentes en producción.",
          ],
        },
        "3": {
          position: "Frontend Developer",
          startDate: "AGO 2022",
          endDate: "OCT 2022",
          highlights: [
            "Refactoricé en React las pantallas de acceso y autenticación para simplificar los componentes y mejorar la validación de formularios.",
            "Creé páginas de presentación e interfaces adaptables para clientes de la consultora con componentes de React y estilos reutilizables.",
          ],
        },
      },
    },
    projects: {
      title: "Proyectos",
      githubLabel: "GitHub",
      deployLabel: "Ver proyecto",
      featuredLabel: "Destacado",
      viewLabel: "Vista de proyectos",
      viewGrid: "Cuadrícula",
      viewList: "Lista",
      technologiesLabel: "Tecnologías",
      items: {
        "7": {
          title: "Radio Atlas",
          description:
            "Explorá ciudades de América en el mapa y escuchá sus radios FM. Podés seguir viajando sin interrumpir la emisora que elegiste.",
        },
        "1": {
          title: "Portfolio interactivo",
          description:
            "Recorré Tokio con mi gata Paris en una escena con efecto parallax o activá el modo lectura para navegar sin animaciones.",
        },
        "2": {
          title: "Videoclub App",
          description:
            "Explorá un catálogo de películas con datos de TMDB y una interfaz inspirada en las plataformas de streaming.",
        },
        "3": {
          title: "Search Images App",
          description:
            "Buscá fotografías en Pixabay y recorré los resultados con desplazamiento infinito.",
        },
        "4": {
          title: "The Weather App",
          description:
            "Consultá el clima con datos de OpenWeather y fotos de Unsplash que acompañan cada búsqueda.",
        },
        "5": {
          title: "The New York Times Books App",
          description: "Descubrí los libros más vendidos de The New York Times por categoría.",
        },
        "6": {
          title: "Poetry Quotes App",
          description:
            "Descubrí una cita de poesía al azar en cada clic, con transiciones animadas.",
        },
      },
    },
    contact: {
      title: "Contacto",
      email: "Email",
      linkedin: "LinkedIn",
      availability: "Abierto a roles remotos",
      localTimeLabel: "Hora local en San Juan",
      profilesLabel: "Perfiles",
      copy: "Copiar email",
      copied: "Email copiado",
      failed: "Seleccioná el email y copialo manualmente.",
      heading: "Trabajemos juntos",
      intro:
        "Estoy abierto a oportunidades remotas como Software Engineer. Si estás formando un equipo o querés conversar sobre un proyecto, me encantaría conocerte.",
      write: "Escribime",
      connect: "Ver perfil",
      code: "Ver repositorios",
      github: "GitHub",
    },
    music: {
      play: "Reproducir música de fondo",
      pause: "Pausar música de fondo",
      error: "No se pudo reproducir la música.",
      nowPlaying: "Reproduciendo",
      paused: "Música de fondo",
      trackTitle: "Retro Evenings",
      trackMeta: "Lofi desde Punta Negra",
    },
    role: "Software Engineer",
  },
};
