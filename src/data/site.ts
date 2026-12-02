export type Language = 'es' | 'en';

export const profile = {
  name: 'Bruno',
  email: 'notbruno@duck.com',
  linkedin: 'https://www.linkedin.com/in/bruno-des/',
  github: 'https://github.com/probablybruno',
};

export function localPath(lang: Language, path = '') {
  return `${lang === 'en' ? '/en' : ''}/${path ? `${path}/` : ''}`;
}

export const content = {
  es: {
    home: 'Inicio', work: 'Proyectos', skip: 'Saltar al contenido',
    language: 'Cambiar a inglés', view: 'VISTA', choose: 'Elegir vista',
    modes: { default: 'Dev', recruiter: 'Reclutador', client: 'Empresa' },
    views: {
      default: {
        kicker: 'Frontend · herramientas internas · automatización',
        headline: ['Código para', 'hacerlo más simple.'],
        intro: 'Soy Bruno. Desarrollo interfaces y herramientas que ayudan a resolver problemas cotidianos. Este es mi espacio de trabajo y proyectos.',
        primary: 'Explorar proyectos', href: '#work',
      },
      recruiter: {
        kicker: 'Bruno · Frontend Developer',
        headline: ['Mi trabajo,', 'en contexto.'],
        intro: 'Experiencia en desarrollo web, emails y herramientas internas. Acá podés ver proyectos y conocer cómo trabajo.',
        primary: 'Revisar proyectos', href: '#work',
      },
      client: {
        kicker: 'Desarrollo web · procesos de trabajo',
        headline: ['Menos pasos.', 'Mejores herramientas.'],
        intro: 'Me interesa crear software que facilite el trabajo de las personas. Estos proyectos muestran algunos de los problemas que exploré y cómo los abordé.',
        primary: 'Ver proyectos', href: '#work',
      },
    },
    selected: 'PROYECTOS SELECCIONADOS', location: 'MONTEVIDEO, URUGUAY',
    identity: 'DESARROLLO WEB',
    extension: {
      title: 'Email Tool', type: 'HERRAMIENTA INTERNA',
      lead: 'Menos trabajo manual y errores en la producción de emails.',
      context: 'Extensión desarrollada con TypeScript y utilizada por los equipos de producción de emails de WPP, incluidos diseñadores y desarrolladores.',
      technology: 'Tecnología', technologyValue: 'TypeScript',
      setting: 'Contexto', settingValue: 'WPP Production Uruguay',
      format: 'Producto', formatValue: 'Extensión de VS Code',
      focus: 'Objetivo', focusValue: 'Automatizar producción y revisión',
      notes: 'Ver el proyecto', project: 'El proyecto', problem: 'El problema',
      problemText: 'Preparar PDFs para Copy y revisar el HTML de los emails requiere tareas manuales. Los errores de compatibilidad con Outlook y otros clientes de correo generan retrabajo cuando se detectan durante las revisiones.',
      approach: 'La herramienta',
      features: [
        'Genera PDFs en segundos para el equipo de Copy, en reemplazo de una preparación manual.',
        'Detecta y corrige errores habituales del HTML que afectan la compatibilidad con Outlook y otros clientes de correo.',
        'Permite detectar errores antes de las revisiones de QA, Copy y cliente, reduciendo retrabajo y ahorrando tiempo.',
      ],
      development: 'El desarrollo',
      developmentText: 'Desarrollada con TypeScript y la API de extensiones de VS Code. Utilicé Codex para iterar sobre la solución durante el desarrollo.',
      back: 'Volver a proyectos',
    },
    ahorrapp: {
      lead: 'Comparar precios para mejorar las compras de todos los días.',
      context: 'Proyecto final de Holberton School. En equipo, pasamos de una idea a un producto en cinco semanas: una herramienta para comparar precios entre supermercados.',
      type: 'PROYECTO EN EQUIPO', duration: 'Duración', durationValue: '5 semanas',
      setting: 'Contexto', settingValue: 'Holberton School',
      format: 'Producto', formatValue: 'Aplicación web',
      focus: 'Objetivo', focusValue: 'Comparar precios',
      notes: 'Ver el proyecto', repository: 'Repositorio',
      project: 'El proyecto', problem: 'El problema',
      problemText: 'Encontrar el mejor precio para una compra habitual implica revisar distintos supermercados. Ahorrapp nació para reunir esa comparación en una aplicación.',
      approach: 'El desarrollo',
      approachText: 'El desafío del proyecto final fue definir una idea y construir un producto en cinco semanas. Trabajamos en equipo para llevar la comparación de precios a una interfaz de consulta.',
      back: 'Volver a proyectos',
    },
    learning: {
      label: 'APRENDIZAJE', title: 'Prácticas con IA',
      intro: 'Ejercicios para aprender a integrar modelos de IA en herramientas internas.',
      repository: 'Ver código',
      items: [
        { name: 'FinAssist', href: 'https://github.com/probablybruno/FinAssist', focus: 'RAG · SQLite FTS5 · Gemini', description: 'Asistente para consultar documentos y mostrar las fuentes de cada respuesta. Una práctica de recuperación de información y generación con contexto.' },
        { name: 'MiniDesk AI', href: 'https://github.com/probablybruno/MiniDesk-AI', focus: 'Vue · FastAPI · SQLite · Gemini', description: 'Herramienta para registrar solicitudes y clasificarlas por categoría, prioridad y resumen. Una práctica de integración entre interfaz, API y un modelo de IA.' },
      ],
    },
    contactLabel: 'CONTACTO',
    contacts: {
      default: { headline: ['Hablemos', 'de código.'], text: 'Si estás construyendo algo o querés intercambiar ideas sobre desarrollo y herramientas, escribime.', action: 'Intercambiar ideas', subject: 'Hablemos de código' },
      recruiter: { headline: ['¿Un lugar', 'en tu equipo?'], text: 'Contame sobre el rol, el equipo y el problema en el que están trabajando.', action: 'Conversar sobre un rol', subject: 'Oportunidad profesional' },
      client: { headline: ['¿Qué necesitás', 'resolver?'], text: 'Contame qué proceso querés mejorar o qué herramienta te está faltando.', action: 'Contarme tu proyecto', subject: 'Consulta sobre un proyecto' },
    },
  },
  en: {
    home: 'Home', work: 'Work', skip: 'Skip to content',
    language: 'Switch to Spanish', view: 'VIEW', choose: 'Choose view',
    modes: { default: 'Dev', recruiter: 'Recruiter', client: 'Company' },
    views: {
      default: {
        kicker: 'Frontend · internal tools · automation',
        headline: ['Code that makes', 'things simpler.'],
        intro: 'I’m Bruno. I build interfaces and tools to help solve everyday problems. This is a collection of my work and projects.',
        primary: 'Explore the work', href: '#work',
      },
      recruiter: {
        kicker: 'Bruno · Frontend Developer',
        headline: ['My work,', 'in context.'],
        intro: 'Experience building websites, emails and internal tools. Explore my projects and learn how I work.',
        primary: 'Review the work', href: '#work',
      },
      client: {
        kicker: 'Web development · workflows',
        headline: ['Fewer steps.', 'Better tools.'],
        intro: 'I’m interested in software that makes people’s work easier. These projects show some of the problems I explored and how I approached them.',
        primary: 'See the work', href: '#work',
      },
    },
    selected: 'SELECTED WORK', location: 'MONTEVIDEO, URUGUAY',
    identity: 'WEB DEVELOPMENT',
    extension: {
      title: 'Email Tool', type: 'INTERNAL TOOL',
      lead: 'Less manual work and fewer errors in email production.',
      context: 'A TypeScript extension used by WPP email production teams, including designers and developers.',
      technology: 'Technology', technologyValue: 'TypeScript',
      setting: 'Context', settingValue: 'WPP Production Uruguay',
      format: 'Product', formatValue: 'VS Code extension',
      focus: 'Goal', focusValue: 'Automate production and review',
      notes: 'Project notes', project: 'The project', problem: 'The problem',
      problemText: 'Preparing PDFs for Copy and reviewing email HTML involves manual tasks. Compatibility errors in Outlook and other email clients lead to rework when caught during reviews.',
      approach: 'The tool',
      features: [
        'Generates PDFs in seconds for the Copy team, replacing manual preparation.',
        'Detects and corrects common HTML errors that affect compatibility with Outlook and other email clients.',
        'Catches errors before QA, Copy and client reviews, reducing rework and saving time.',
      ],
      development: 'The development',
      developmentText: 'Built with TypeScript and the VS Code extension API. I used Codex to iterate on the solution during development.',
      back: 'Back to work',
    },
    ahorrapp: {
      lead: 'Compare prices to improve your everyday grocery shopping.',
      context: 'Holberton School’s final project. As a team, we went from an idea to a product in five weeks: a tool to compare prices across supermarkets.',
      type: 'TEAM PROJECT', duration: 'Duration', durationValue: '5 weeks',
      setting: 'Context', settingValue: 'Holberton School',
      format: 'Product', formatValue: 'Web application',
      focus: 'Goal', focusValue: 'Price comparison',
      notes: 'Project notes', repository: 'Repository',
      project: 'The project', problem: 'The problem',
      problemText: 'Finding the best price for everyday groceries involves checking several supermarkets. Ahorrapp was created to bring that comparison into one application.',
      approach: 'The development',
      approachText: 'The final project’s challenge was to define an idea and build a product in five weeks. We worked as a team to turn supermarket price comparison into a searchable interface.',
      back: 'Back to work',
    },
    learning: {
      label: 'LEARNING', title: 'AI practice',
      intro: 'Exercises to learn how to integrate AI models into internal tools.',
      repository: 'View code',
      items: [
        { name: 'FinAssist', href: 'https://github.com/probablybruno/FinAssist', focus: 'RAG · SQLite FTS5 · Gemini', description: 'An assistant for querying documents and showing the sources behind each answer. An exercise in information retrieval and generation with context.' },
        { name: 'MiniDesk AI', href: 'https://github.com/probablybruno/MiniDesk-AI', focus: 'Vue · FastAPI · SQLite · Gemini', description: 'A tool for recording requests and generating a category, priority and summary. An exercise in connecting a frontend, an API and an AI model.' },
      ],
    },
    contactLabel: 'CONTACT',
    contacts: {
      default: { headline: ['Let’s talk', 'about code.'], text: 'Building something or looking to exchange ideas about development and tools? Get in touch.', action: 'Exchange ideas', subject: 'Let’s talk about code' },
      recruiter: { headline: ['A place', 'on your team?'], text: 'Tell me about the role, the team and the problem you’re working on.', action: 'Discuss a role', subject: 'Professional opportunity' },
      client: { headline: ['What needs', 'solving?'], text: 'Tell me about the process you want to improve or the tool you’re missing.', action: 'Tell me about your project', subject: 'Project enquiry' },
    },
  },
} as const;
