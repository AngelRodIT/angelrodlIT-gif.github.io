/*
  Single source of truth for the site copy, in English (en) and Spanish (es).
  index.html and work/gym/ render from this file.
  Language-neutral data (links, stacks, images) lives in `shared`.
*/
window.SITE = {
  shared: {
    name: "Angel Gabriel Rodríguez López",
    shortName: "Angel Rodríguez",
    email: "angel.rodl.it@gmail.com",
    github: "https://github.com/AngelRodIT",
    githubLabel: "github.com/AngelRodIT",
    linkedin: "https://www.linkedin.com/in/angel-gabriel-rodríguez-lópez-b796bb423",
    linkedinLabel: "LinkedIn",
    resume: {
      en: "assets/Angel-Rodriguez-Resume.pdf",
      es: "assets/Angel-Rodriguez-CV-ES.pdf"
    },
    stackLine: ["Python", "FastAPI", "PostgreSQL", "Linux", "Docker", "AWS", "CCNA"],
    experience: [
      {
        id: "iqtp",
        tone: "ok",
        diagram: "work/iqtp-workflow/",
        stack: ["Python", "FastAPI", "PostgreSQL", "Vue 3", "Docker", "Linux", "HTTPS"]
      },
      {
        id: "sedarpe",
        tone: "done",
        stack: ["Windows Server", "Active Directory", "pfSense", "Cisco", "Wi-Fi", "Segmentation"]
      }
    ],
    projects: [
      {
        id: "gym",
        tone: "ok",
        repo: "https://github.com/AngelRodIT/gym-management-system-biometric",
        stack: ["C#", ".NET Framework 4.8", "WPF", "SQL Server", "DigitalPersona SDK", "GitHub Actions"],
        page: "work/gym/"
      },
      {
        id: "techcards",
        tone: "ok",
        repo: "https://github.com/AngelRodIT/techcards-srs",
        stack: ["Python", "FastAPI", "SQLAlchemy 2", "Alembic", "PostgreSQL", "Docker", "GitHub Actions", "pytest"]
      },
      {
        id: "aws-notary",
        tone: "done",
        stack: ["EC2", "EBS", "VPC", "S3", "Systems Manager", "IAM", "Budgets", "Docker Compose", "Nginx", "Cloudflare"]
      }
    ],
    // Used by work/gym/. The two notebook photos have the members' names covered.
    gymDemo: "demo/gym/",
    gymBefore: [
      { src: "assets/projects/gym/before-cash.webp", w: 995, h: 1292 },
      { src: "assets/projects/gym/before-members.webp", w: 925, h: 1010 }
    ],
    // Base version (July 2026) next to today's app. The "after" shots come from the app repo's CI run.
    gymPairs: [
      [{ src: "assets/projects/gym/01-dashboard.webp", w: 1067, h: 712 }, { src: "assets/projects/gym/after-dashboard.webp", w: 1280, h: 883 }],
      [{ src: "assets/projects/gym/02-members.webp", w: 1068, h: 709 }, { src: "assets/projects/gym/after-members.webp", w: 1280, h: 883 }],
      [{ src: "assets/projects/gym/06-payments.webp", w: 1071, h: 709 }, { src: "assets/projects/gym/after-payments.webp", w: 1280, h: 883 }],
      [{ src: "assets/projects/gym/07-register-payment.webp", w: 333, h: 392 }, { src: "assets/projects/gym/after-checkout.webp", w: 1280, h: 942 }]
    ],
    gymNew: [
      { src: "assets/projects/gym/new-access.webp", w: 1280, h: 923 },
      { src: "assets/projects/gym/new-audit.webp", w: 1280, h: 799 },
      { src: "assets/projects/gym/new-settings.webp", w: 1280, h: 883 }
    ],
    skills: [
      ["Python", "FastAPI", "SQLAlchemy 2", "Alembic", "PostgreSQL", "SQL", "pytest", "Git / GitHub", "C# / .NET", "SQL Server"],
      ["AWS EC2", "EBS", "VPC", "S3", "Systems Manager", "IAM", "Budgets", "Docker", "Docker Compose", "GitHub Actions", "Linux", "Nginx", "Cloudflare"],
      ["Cisco routing & switching", "TCP/IP", "Segmentation", "pfSense", "Windows Server", "Active Directory"]
    ]
  },

  en: {
    meta: {
      title: "Angel Gabriel Rodríguez López — Software Developer | Backend, Cloud & Infrastructure",
      description: "Software developer in Chetumal, Mexico (CCNA). Backend with Python, FastAPI, and PostgreSQL, plus the Linux, Docker, AWS, and networking to run it. Open to remote work."
    },
    ui: {
      skip: "Skip to content",
      menu: "Menu",
      nav: { about: "About", experience: "Experience", projects: "Projects", skills: "Skills", education: "Education", contact: "Contact" },
      resume: "Download résumé",
      resumeShort: "Résumé (PDF)",
      github: "GitHub",
      email: "Email",
      emailMe: "Email Angel",
      linkedin: "LinkedIn",
      newTab: "(opens in a new tab)",
      lang: "Español",
      langShort: "ES",
      langAria: "Ver el sitio en español",
      themeToDark: "Switch to dark theme",
      themeToLight: "Switch to light theme",
      stack: "Stack",
      repo: "View the repository",
      noRepo: "No public repository.",
      demoTitle: "Try it: interactive demo",
      demoNote: "A browser simulation of the base version: same screens and the same rules (renewals that keep remaining days, the payment transaction, 1:N fingerprint matching) with sample data. The real app is a Windows desktop app and needs SQL Server and a DigitalPersona reader.",
      demoOpen: "Open the demo full screen",
      demoShort: "Interactive demo",
      expand: "Show details",
      prev: "Previous",
      next: "Next",
      close: "Close",
      backToTop: "Back to top",
      status: { ok: "Active", done: "Completed" },
      kickers: {
        about: "About",
        experience: "Experience",
        projects: "Projects",
        skills: "Skills",
        education: "Education & certifications",
        contact: "Contact"
      },
      titles: {
        about: "A developer who also knows the network the software runs on.",
        experience: "Where I've worked",
        projects: "Selected projects",
        skills: "Technical skills",
        education: "Education & certifications",
        contact: "Open to software, cloud, and infrastructure roles, remote."
      },
      languagesTitle: "Languages",
      certsTitle: "Certifications",
      summaryTitle: "Summary",
      contactTitle: "Contact"
    },
    story: {
      hello: "Hi, I'm Angel!",
      kicker: "My story",
      title: "From cables and routers to software people use every day",
      glance: "At a glance",
      chapters: [
        { when: "2022", title: "It started with networks", text: "I began Network Engineering at UAQROO and learned how data really moves: routing, switching, TCP/IP, segmentation. That path ended with my CCNA, and with a habit of asking where software actually runs." },
        { when: "Feb – Jun 2025", title: "My first real system", text: "I built a desktop app together with a gym: memberships, billing, and fingerprint access control. It taught me that real users bring real edge cases, like renewals that must keep the days already paid.", link: "gym" },
        { when: "Jan – Sep 2026", title: "Infrastructure in the field", text: "As an IT infrastructure intern at SEDARPE, I coordinated a team of 4 to diagnose the network, reorganized it with segmentation, and deployed Windows Server, Active Directory, and pfSense." },
        { when: "Sep – Nov 2026", title: "Software in production", text: "The director of IQTP asked me to replace an online Excel tracker. I designed and shipped a FastAPI + PostgreSQL system that 9 attorneys and the director use today to manage 1,300–1,500 case files a year.", link: "iqtp" },
        { when: "Oct 2026", title: "Cloud, locked down", text: "I deployed a demo platform on AWS with no SSH at all: only Cloudflare on ports 80 and 443, Session Manager for admin, secrets in Parameter Store, and budget alerts.", link: "aws-notary" },
        { when: "Now", title: "Leveling up, in the open", text: "I'm building TechCards SRS, a spaced-repetition API with 173 tests in CI, using an AI-agent workflow where I set the acceptance criteria and review every change. Next: a remote role in software, cloud, or infrastructure.", link: "techcards" }
      ],
      readMore: "See it below",
      contactBox: "Have a role in mind?"
    },
    hero: {
      location: "Chetumal, Quintana Roo, Mexico · Available for remote work",
      headline: "Software Developer · Backend, Cloud & Infrastructure",
      lede: "Network Engineering graduate with a CCNA, focused on building software end to end: backend with Python, FastAPI, and PostgreSQL, and the Linux, Docker, and AWS infrastructure it runs on. I built and deployed a case-tracking system that attorneys at a public institution use today, running on Linux with Docker and HTTPS.",
      facts: ["CCNA · Active", "English B2", "In production at IQTP", "173 tests in CI"]
    },
    metrics: [
      { value: "1,300–1,500", label: "case files a year managed by the system I built" },
      { value: "10", label: "people using it in production" },
      { value: "20+", label: "PostgreSQL tables with versioned migrations" },
      { value: "173", label: "pytest tests in CI on TechCards SRS" }
    ],
    about: [
      "I recently graduated in Network Engineering from the Universidad Autónoma del Estado de Quintana Roo (UAQROO); my degree is being processed. I hold an active CCNA.",
      "My focus is backend development with Python, FastAPI, and PostgreSQL. I created and deployed a case-tracking system that attorneys at a public institution use every day, on Linux with Docker and HTTPS.",
      "I'm comfortable with the infrastructure software runs on: networks, firewalls, and AWS. Spanish is my native language and my English is B2."
    ],
    experience: [
      {
        role: "Backend Developer",
        project: "Appeals case-tracking system for attorneys",
        org: "Instituto Quintanarroense de Transparencia para el Pueblo (IQTP)",
        note: "Commissioned by the institute's director",
        dates: "Sep – Nov 2026",
        status: "In production",
        diagram: {
          title: "Process map, before the code",
          text: "Before building, I mapped with the attorneys how an appeal moves through the institute: 2 roles, 7 decisions, 5 legal deadlines, and the 12 statuses a case file can take.",
          cta: "See the workflow diagram"
        },
        bullets: [
          "Replaced an online Excel tracker with a system that manages 1,300–1,500 case files a year: it records cases, filings, notifications, and consolidations, with procedural status and a history of every change.",
          "Designed the backend with role-based permissions, secure sessions, and a PostgreSQL schema of 20+ tables, with versioned migrations (SHA-256 checksums, advisory locks) and tests against a real PostgreSQL instance.",
          "Deployed it with Docker on the institute's Linux server over HTTPS; delivery accepted by the Head of IT. It is used by 10 people (9 attorneys and the director) and is now maintained by the institute's engineering team."
        ]
      },
      {
        role: "IT Infrastructure Intern",
        project: "Professional residency and social service",
        org: "SEDARPE — IT Department",
        note: "",
        dates: "Jan – Sep 2026",
        status: "Completed",
        bullets: [
          "Coordinated a team of 4 in assessing the existing network to find faults and improvement opportunities; reorganized the topology with segmentation.",
          "Deployed Windows Server with Active Directory and pfSense as the firewall; configured access points with separate SSIDs and switches with trunk links.",
          "Documented the resulting infrastructure and provided technical support to users."
        ]
      }
    ],
    projects: [
      {
        title: "Gym management system",
        subtitle: "Open source · biometric access",
        dates: "Feb 2025 – present",
        status: "In progress",
        bullets: [
          "Desktop system for memberships, billing, and access control, built with a gym to replace the paper notebook it ran on.",
          "1:N biometric identification (DigitalPersona U.are.U 4500) with an in-memory template cache, and atomic billing with row locking (UPDLOCK, ROWLOCK).",
          "Now being prepared for its front-desk pilot: operator accounts with an audit trail, payment retries that never charge twice, and verified backups.",
          "I wrote the base by hand and now optimize it with a multi-agent workflow: one agent implements, another reviews the diff, and Windows CI checks every PR. I set the scope and approve the changes."
        ],
        page: {
          title: "From the notebook to the app",
          text: "How the gym kept its records before, an interactive demo, and the app before and after AI.",
          cta: "See the case and try the demo"
        }
      },
      {
        title: "TechCards SRS",
        subtitle: "Spaced-repetition REST API",
        dates: "Nov 2026 – present",
        status: "In progress",
        bullets: [
          "Designed a spaced-repetition (SM-2) REST API for practicing technical English for interviews: users fetch a deck's due cards, submit a grade, and the algorithm schedules the next review. 54 endpoints, 7 tables, 9 migrations.",
          "173 pytest tests in CI (GitHub Actions) on SQLite and PostgreSQL, with migration verification (alembic check) and a Docker image build.",
          "AI-agent-assisted development with a workflow I designed: scoped tasks, a local gate (ruff, pytest, alembic), independent review of the exact diff, CI on every PR, and custom and pstack skills to improve agent-written code. I defined the acceptance criteria and approved every change."
        ]
      },
      {
        title: "AWS demo deployment",
        subtitle: "Web platform for notary offices",
        dates: "Oct 2026",
        status: "Completed",
        bullets: [
          "Built the demo infrastructure on an EC2 instance (Amazon Linux 2023, us-east-2) with Docker Compose (app, PostgreSQL, Nginx, and GoTrue), an encrypted EBS volume, and two private S3 buckets.",
          "Locked down the network surface: Security Groups allow only ports 80 and 443 from Cloudflare IPs (SSL Full strict), no SSH; administration through Session Manager, secrets in Parameter Store, a dedicated IAM role, and cost alerts with AWS Budgets."
        ]
      }
    ],
    gymCase: {
      metaTitle: "Gym system: from a notebook to an app",
      metaDescription: "How a gym went from a paper notebook to a desktop system with biometric access: the notebook, an interactive demo, and the app before and after AI.",
      back: "← Back to the portfolio",
      label: "Gym · Case study",
      title: "From a paper notebook to the front desk",
      intro: "The gym ran on a notebook. I built a Windows desktop app with it for memberships, billing, and fingerprint access, and I'm now preparing it for its front-desk pilot.",
      beforeTitle: "Before: the notebook",
      beforeText: "Payments, visits, debts, and the cash count shared one page. Monthly members were on a separate list, by date, ticked off by hand.",
      before: [
        ["Payments and cash count", "Handwritten notebook page with daily payments, a partial payment, and cash totals. Names are covered."],
        ["Monthly members", "Handwritten list of members grouped by date in March, some marked with a star. Names are covered."]
      ],
      beforeNote: "Real photos from March 2025. Names are covered to protect the gym's members.",
      demoTitle: "Try it: demo of the base version",
      nowTitle: "What I'm working on",
      now: [
        ["Billing", "Retries that never charge twice, internal receipts, and validated amounts."],
        ["Access", "Identification, access decision, and attendance as separate steps, plus operator accounts with permissions and an audit trail."],
        ["Operations", "Backups verified before old ones are deleted, and an installer whose rollback is rehearsed in CI."]
      ],
      next: "In progress: charging several periods at once and warning when a database migration is missing. A collaborator contributes to the touch interface.",
      flowTitle: "Annex: before and after AI",
      flowText: "I wrote the base by hand. I now improve it with my multi-agent workflow, one small change at a time.",
      flow: [
        ["Scope", "I define the issue and its acceptance criteria."],
        ["Implement", "One agent works on its own branch."],
        ["Review", "Another agent, read-only, checks the exact diff."],
        ["Verify", "CI builds and tests on Windows, and I approve the merge."]
      ],
      beforeAi: "Before AI",
      afterAi: "After AI",
      pairs: [
        ["Home", "Comparisons with earlier periods and memberships about to expire, ready to charge.", "Base version home screen with totals, recent payments, and two charts.", "Current home screen with income compared with earlier periods and a list of memberships about to expire."],
        ["Members", "Status filters and a side panel with the plan, remaining days, and fingerprint.", "Base version members table with status, plan, and dates.", "Current members screen with status filters and a side panel for one member."],
        ["Payments", "A breakdown by plan: expected against charged.", "Base version payments screen with totals by membership and a date filter.", "Current payments screen with totals for the period and a breakdown by plan."],
        ["Charging a member", "Touch screen with payment method, change due, and the new end date.", "Base version payment dialog with membership, price, and date.", "Current touch checkout with plans, payment method, and a numeric keypad."]
      ],
      newTitle: "Also new or rebuilt",
      newShots: [
        ["Access control", "Access screen showing a member admitted, the reason, and the next step."],
        ["Audit trail", "Audit screen listing who did each operation, when, and its result."],
        ["Settings: cleanup and export", "Settings screen with expired-member cleanup, quarterly CSV export, and audit."]
      ],
      pairsNote: "Before: version from July 2026. After: the app as built by CI in December 2026, with made-up data; the test machine has no fingerprint reader."
    },
    skills: ["Backend", "Cloud & DevOps", "Networking & systems"],
    education: {
      degree: "Network Engineering",
      school: "Universidad Autónoma del Estado de Quintana Roo (UAQROO)",
      detail: "2022 – 2026 · Graduated, degree in process"
    },
    certs: [
      { name: "Cisco Certified Network Associate (CCNA)", detail: "Active · Cisco ID CSCO15055190" },
      { name: "Oracle Cloud Infrastructure AI Foundations Associate", detail: "Oracle" },
      { name: "AWS Certified Solutions Architect – Associate", detail: "In preparation · expected February 2027" }
    ],
    languages: ["Spanish — native", "English — B2"],
    contact: {
      lede: "Python, FastAPI, and PostgreSQL, with the Linux, Docker, and AWS skills to ship it. Based in Chetumal, Quintana Roo, Mexico, and available for remote work. I read every email."
    },
    footer: "© 2026 Angel Gabriel Rodríguez López"
  },

  es: {
    meta: {
      title: "Angel Gabriel Rodríguez López — Desarrollador de Software | Backend, Cloud e Infraestructura",
      description: "Desarrollador de software en Chetumal, México (CCNA). Backend con Python, FastAPI y PostgreSQL, y lo necesario en Linux, Docker, AWS y redes para operarlo. Disponible para trabajo remoto."
    },
    ui: {
      skip: "Ir al contenido",
      menu: "Menú",
      nav: { about: "Perfil", experience: "Experiencia", projects: "Proyectos", skills: "Habilidades", education: "Educación", contact: "Contacto" },
      resume: "Descargar CV",
      resumeShort: "CV (PDF)",
      github: "GitHub",
      email: "Correo",
      emailMe: "Escribir a Angel",
      linkedin: "LinkedIn",
      newTab: "(se abre en una pestaña nueva)",
      lang: "English",
      langShort: "EN",
      langAria: "View the site in English",
      themeToDark: "Cambiar a tema oscuro",
      themeToLight: "Cambiar a tema claro",
      stack: "Stack",
      repo: "Ver el repositorio",
      noRepo: "Sin repositorio público.",
      demoTitle: "Pruébalo: demo interactiva",
      demoNote: "Simulación web de la versión base: las mismas pantallas y las mismas reglas (renovaciones que conservan los días restantes, la transacción de cobro, identificación de huella 1:N) con datos de ejemplo. La app real es de escritorio para Windows y requiere SQL Server y un lector DigitalPersona.",
      demoOpen: "Abrir la demo en pantalla completa",
      demoShort: "Demo interactiva",
      expand: "Ver detalles",
      prev: "Anterior",
      next: "Siguiente",
      close: "Cerrar",
      backToTop: "Volver arriba",
      status: { ok: "Activo", done: "Concluido" },
      kickers: {
        about: "Perfil",
        experience: "Experiencia",
        projects: "Proyectos",
        skills: "Habilidades",
        education: "Educación y certificaciones",
        contact: "Contacto"
      },
      titles: {
        about: "Un desarrollador que también conoce la red donde corre el software.",
        experience: "Dónde he trabajado",
        projects: "Proyectos destacados",
        skills: "Habilidades técnicas",
        education: "Educación y certificaciones",
        contact: "Disponible para puestos de software, cloud e infraestructura, en remoto."
      },
      languagesTitle: "Idiomas",
      certsTitle: "Certificaciones",
      summaryTitle: "Resumen",
      contactTitle: "Contacto"
    },
    story: {
      hello: "¡Hola, soy Angel!",
      kicker: "Mi historia",
      title: "De cables y routers a software que la gente usa todos los días",
      glance: "En resumen",
      chapters: [
        { when: "2022", title: "Todo empezó con las redes", text: "Entré a Ingeniería en Redes en la UAQROO y aprendí cómo se mueven de verdad los datos: enrutamiento, conmutación, TCP/IP, segmentación. Ese camino terminó con mi CCNA y con la costumbre de preguntarme dónde corre realmente el software." },
        { when: "Feb. – Jun. 2025", title: "Mi primer sistema real", text: "Construí una app de escritorio junto con un gimnasio: membresías, cobranza y control de acceso con huella. Aprendí que los usuarios reales traen casos reales, como renovaciones que deben conservar los días ya pagados.", link: "gym" },
        { when: "Ene. – Sep. 2026", title: "Infraestructura en campo", text: "Como pasante de infraestructura de TI en SEDARPE, coordiné a un equipo de 4 personas para diagnosticar la red, la reorganicé con segmentación e implementé Windows Server, Active Directory y pfSense." },
        { when: "Sep. – Nov. 2026", title: "Software en producción", text: "El director del IQTP me encargó reemplazar un control en Excel en línea. Diseñé y entregué un sistema con FastAPI y PostgreSQL que hoy usan 9 abogados y el director para gestionar entre 1,300 y 1,500 expedientes al año.", link: "iqtp" },
        { when: "Oct. 2026", title: "La nube, bien cerrada", text: "Desplegué una plataforma de demostración en AWS sin SSH: solo Cloudflare en los puertos 80 y 443, Session Manager para administrar, secretos en Parameter Store y alertas de presupuesto.", link: "aws-notary" },
        { when: "Hoy", title: "Seguir creciendo, en público", text: "Estoy construyendo TechCards SRS, una API de repaso espaciado con 173 pruebas en CI, con un flujo de agentes de IA donde yo defino los criterios de aceptación y reviso cada cambio. Lo siguiente: un puesto remoto en software, cloud o infraestructura.", link: "techcards" }
      ],
      readMore: "Verlo abajo",
      contactBox: "¿Tienes un puesto en mente?"
    },
    hero: {
      location: "Chetumal, Quintana Roo, México · Disponible para trabajo remoto",
      headline: "Desarrollador de Software · Backend, Cloud e Infraestructura",
      lede: "Egresado de Ingeniería en Redes con certificación CCNA, enfocado en construir software de punta a punta: backend con Python, FastAPI y PostgreSQL, y la infraestructura en Linux, Docker y AWS donde corre. Creé y desplegué un sistema de seguimiento de expedientes que hoy usan los abogados de una institución pública, en Linux con Docker y HTTPS.",
      facts: ["CCNA · Vigente", "Inglés B2", "En producción en el IQTP", "173 pruebas en CI"]
    },
    metrics: [
      { value: "1,300–1,500", label: "expedientes al año gestionados por el sistema que construí" },
      { value: "10", label: "personas lo usan en producción" },
      { value: "20+", label: "tablas PostgreSQL con migraciones versionadas" },
      { value: "173", label: "pruebas pytest en CI en TechCards SRS" }
    ],
    about: [
      "Soy egresado de Ingeniería en Redes por la Universidad Autónoma del Estado de Quintana Roo (UAQROO), con el título en trámite, y cuento con la certificación CCNA vigente.",
      "Me enfoco en backend con Python, FastAPI y PostgreSQL. Creé y desplegué un sistema de seguimiento de expedientes que hoy usan los abogados de una institución pública, en Linux con Docker y HTTPS.",
      "Trabajo cómodamente con la infraestructura donde corre el software: redes, firewalls y AWS. Mi idioma nativo es el español y mi nivel de inglés es B2."
    ],
    experience: [
      {
        role: "Desarrollador backend",
        project: "Sistema de seguimiento de recursos de revisión para abogados",
        org: "Instituto Quintanarroense de Transparencia para el Pueblo (IQTP)",
        note: "Proyecto por encargo del director del instituto",
        dates: "Sep. – Nov. 2026",
        status: "En producción",
        diagram: {
          title: "Mapa del proceso, antes del código",
          text: "Antes de construir, levanté con los abogados cómo avanza un recurso de revisión: 2 roles, 7 decisiones, 5 plazos legales y los 12 estatus que puede tomar un expediente.",
          cta: "Ver el diagrama del flujo"
        },
        bullets: [
          "Reemplacé el control en Excel en línea por un sistema que gestiona entre 1,300 y 1,500 expedientes al año: registra expedientes, actuaciones, notificaciones y acumulaciones, con estado procesal e historial de cada cambio.",
          "Diseñé el backend con permisos por rol, sesiones seguras y un esquema PostgreSQL de más de 20 tablas, con migraciones versionadas (checksums SHA-256, advisory locks) y pruebas contra PostgreSQL real.",
          "Lo desplegué en Docker sobre el servidor Linux del Instituto con HTTPS; entrega aceptada por el Jefe de TI. Hoy lo usan 10 personas (9 abogados y el director) y queda a cargo del equipo de ingeniería del Instituto."
        ]
      },
      {
        role: "Pasante de Infraestructura de TI",
        project: "Residencia profesional y servicio social",
        org: "SEDARPE — Depto. de Informática",
        note: "",
        dates: "Ene. – Sep. 2026",
        status: "Concluido",
        bullets: [
          "Coordiné a un equipo de 4 personas en el diagnóstico de la red existente para identificar fallas y oportunidades de mejora; reorganicé la topología con segmentación.",
          "Implementé Windows Server con Active Directory y pfSense como firewall; configuré puntos de acceso con SSIDs independientes y switches con enlaces troncales.",
          "Documenté la infraestructura resultante y di soporte técnico a usuarios."
        ]
      }
    ],
    projects: [
      {
        title: "Sistema de gestión de gimnasio",
        subtitle: "Open source · acceso biométrico",
        dates: "Feb. 2025 – actualidad",
        status: "En desarrollo",
        bullets: [
          "Sistema de escritorio para membresías, cobranza y control de accesos, desarrollado junto con un gimnasio para reemplazar la libreta con la que se administraba.",
          "Identificación biométrica 1:N (DigitalPersona U.are.U 4500) con caché de plantillas en memoria y cobranza atómica con bloqueo de fila (UPDLOCK, ROWLOCK).",
          "Hoy lo preparo para su piloto en recepción: cuentas de operador con auditoría, reintentos de cobro que no duplican el cargo y respaldos verificados.",
          "Escribí la base a mano y ahora la optimizo con un flujo multiagente: un agente implementa, otro revisa el diff y la CI en Windows comprueba cada PR. Yo defino el alcance y apruebo los cambios."
        ],
        page: {
          title: "De la libreta a la app",
          text: "Cómo llevaba sus registros el gimnasio, una demo interactiva y la app antes y después de la IA.",
          cta: "Ver el caso y probar la demo"
        }
      },
      {
        title: "TechCards SRS",
        subtitle: "API REST de repaso espaciado",
        dates: "Nov. 2026 – actualidad",
        status: "En desarrollo",
        bullets: [
          "Diseñé una API REST de repaso espaciado (SM-2) para practicar inglés técnico de entrevistas: el usuario consulta las tarjetas pendientes de un mazo, registra su calificación y el algoritmo reprograma el siguiente repaso. 54 endpoints, 7 tablas, 9 migraciones.",
          "173 pruebas pytest en CI (GitHub Actions) sobre SQLite y PostgreSQL, con verificación de migraciones (alembic check) y build de la imagen Docker.",
          "Desarrollo asistido por agentes de IA con un flujo que diseñé: encargos acotados, gate local (ruff, pytest, alembic), revisión independiente del diff exacto, CI en cada PR y skills propios y de pstack para mejorar el código de los agentes. Yo definí los criterios de aceptación y aprobé cada cambio."
        ]
      },
      {
        title: "Despliegue de demostración en AWS",
        subtitle: "Plataforma web para notarías",
        dates: "Oct. 2026",
        status: "Concluido",
        bullets: [
          "Monté la infraestructura de la demo en una instancia EC2 (Amazon Linux 2023, us-east-2) con Docker Compose (app, PostgreSQL, Nginx y GoTrue), volumen EBS cifrado y dos buckets S3 privados.",
          "Cerré la superficie de red: Security Groups solo a los puertos 80 y 443 desde IPs de Cloudflare (SSL Full strict), sin SSH; administración con Session Manager, secretos en Parameter Store, rol IAM dedicado y alertas de costo con AWS Budgets."
        ]
      }
    ],
    gymCase: {
      metaTitle: "Sistema de gimnasio: de la libreta a la app",
      metaDescription: "Cómo pasó un gimnasio de la libreta a un sistema de escritorio con acceso biométrico: la libreta, una demo interactiva y la app antes y después de la IA.",
      back: "← Volver al portafolio",
      label: "Gimnasio · Caso",
      title: "De la libreta a la recepción",
      intro: "El gimnasio se administraba con una libreta. Junto con ellos desarrollé una app de escritorio para Windows con membresías, cobranza y acceso por huella, y ahora la preparo para su piloto en recepción.",
      beforeTitle: "Antes: la libreta",
      beforeText: "Cobros, visitas, adeudos y corte de caja compartían la misma hoja. Las mensualidades iban en otra lista, por fecha y marcadas a mano.",
      before: [
        ["Cobros y corte de caja", "Hoja de libreta escrita a mano con cobros por día, un pago parcial y totales de caja. Los nombres están tapados."],
        ["Mensualidades", "Lista escrita a mano de socios agrupados por fecha de marzo, algunos marcados con estrella. Los nombres están tapados."]
      ],
      beforeNote: "Fotos reales de marzo de 2025. Los nombres están tapados para proteger a los socios.",
      demoTitle: "Pruébalo: demo de la versión base",
      nowTitle: "En qué trabajo ahora",
      now: [
        ["Cobranza", "Reintentos que no duplican el cargo, comprobantes internos e importes validados."],
        ["Acceso", "Identificación, decisión de acceso y asistencia como pasos separados, y cuentas de operador con permisos y auditoría."],
        ["Operación", "Respaldos verificados antes de borrar los antiguos y un instalador cuya reversión se ensaya en la CI."]
      ],
      next: "En curso: cobrar varios periodos a la vez y avisar cuando falta una migración de la base. Un colaborador contribuye a la interfaz táctil.",
      flowTitle: "Anexo: antes y después de la IA",
      flowText: "Escribí la base a mano. Ahora la mejoro con mi flujo multiagente, con cambios pequeños.",
      flow: [
        ["Alcance", "Defino el issue y sus criterios de aceptación."],
        ["Implementación", "Un agente trabaja en su propia rama."],
        ["Revisión", "Otro agente, en solo lectura, revisa el diff exacto."],
        ["Verificación", "La CI compila y prueba en Windows, y yo apruebo el merge."]
      ],
      beforeAi: "Antes de la IA",
      afterAi: "Después de la IA",
      pairs: [
        ["Inicio", "Comparación con periodos anteriores y membresías por vencer, listas para cobrar.", "Inicio de la versión base con totales, pagos recientes y dos gráficas.", "Inicio actual con ingresos comparados con periodos anteriores y lista de membresías por vencer."],
        ["Miembros", "Filtros por estado y ficha lateral con plan, días restantes y huella.", "Tabla de miembros de la versión base con estado, plan y fechas.", "Pantalla actual de miembros con filtros por estado y ficha lateral de un socio."],
        ["Pagos", "Desglose por plan: lo esperado frente a lo cobrado.", "Pagos de la versión base con totales por membresía y filtro por fecha.", "Pagos actual con totales del periodo y desglose por plan."],
        ["Cobro", "Pantalla táctil con método de pago, cambio y nueva vigencia.", "Diálogo de cobro de la versión base con membresía, precio y fecha.", "Cobro táctil actual con planes, método de pago y teclado numérico."]
      ],
      newTitle: "También nuevas o rehechas",
      newShots: [
        ["Control de acceso", "Pantalla de acceso con un socio admitido, el motivo y el siguiente paso."],
        ["Auditoría", "Pantalla de auditoría con quién hizo cada operación, cuándo y su resultado."],
        ["Configuración: limpieza y exportación", "Pantalla de configuración con limpieza de socios vencidos, exportación trimestral en CSV y auditoría."]
      ],
      pairsNote: "Antes: versión de julio de 2026. Después: la app que compila la CI en diciembre de 2026, con datos ficticios; el equipo de pruebas no tiene lector de huella."
    },
    skills: ["Backend", "Cloud y DevOps", "Redes y sistemas"],
    education: {
      degree: "Ingeniería en Redes",
      school: "Universidad Autónoma del Estado de Quintana Roo (UAQROO)",
      detail: "2022 – 2026 · Egresado, título en trámite"
    },
    certs: [
      { name: "Cisco Certified Network Associate (CCNA)", detail: "Vigente · Cisco ID CSCO15055190" },
      { name: "Oracle Cloud Infrastructure AI Foundations Associate", detail: "Oracle" },
      { name: "AWS Certified Solutions Architect – Associate", detail: "En preparación · fecha estimada: febrero de 2027" }
    ],
    languages: ["Español — nativo", "Inglés — B2"],
    contact: {
      lede: "Python, FastAPI y PostgreSQL, con lo necesario en Linux, Docker y AWS para ponerlo en producción. Vivo en Chetumal, Quintana Roo, México, y estoy disponible para trabajo remoto. Leo cada correo."
    },
    footer: "© 2026 Angel Gabriel Rodríguez López"
  }
};
