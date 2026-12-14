export type Lang = 'es' | 'en';

export const defaultLang: Lang = 'es';

const dict: Record<string, Record<Lang, string>> = {
  // Nav
  'nav.proyectos': { es: 'Proyectos', en: 'Projects' },
  'nav.estudio': { es: 'Estudio', en: 'Studio' },
  'nav.servicios': { es: 'Servicios', en: 'Services' },
  'nav.journal': { es: 'Journal', en: 'Journal' },
  'nav.contacto': { es: 'Contacto', en: 'Contact' },
  'nav.metodologia': { es: 'Metodología', en: 'Methodology' },
  'nav.mariangeles': { es: 'Sobre Mariángeles', en: 'About Mariángeles' },

  // Hero
  'hero.subtitle': { es: 'Estudio de Arquitectura en Palma de Mallorca', en: 'Architecture Studio in Palma de Mallorca' },
  'hero.scroll': { es: 'Descubrir', en: 'Discover' },

  // Home sections
  'home.intro.title': { es: 'Arquitectura que escucha', en: 'Architecture that listens' },
  'home.intro.text': {
    es: 'Cada proyecto nace de una conversación. Escuchamos cómo vives, cómo te mueves, qué luz necesitas. Después, proyectamos.',
    en: 'Every project begins with a conversation. We listen to how you live, how you move, what light you need. Then, we design.'
  },
  'home.projects.title': { es: 'Proyectos seleccionados', en: 'Selected projects' },
  'home.projects.eyebrow': { es: 'Portfolio', en: 'Portfolio' },
  'home.projects.subtitle': {
    es: 'Una selección de obra nueva y reformas integrales realizadas en Mallorca, donde cada espacio responde a su lugar y a quien lo habita.',
    en: 'A selection of new builds and full renovations across Mallorca, where every space responds to its site and to those who live in it.'
  },
  'home.projects.viewall': { es: 'Ver todos los proyectos', en: 'View all projects' },
  'home.philosophy.title': { es: 'Filosofía', en: 'Philosophy' },
  'home.philosophy.lead': {
    es: 'No proyectamos estilos. Proyectamos formas de habitar.',
    en: 'We don\'t design styles. We design ways of living.'
  },
  'home.philosophy.text': {
    es: 'Cada encargo nace de una escucha atenta: del lugar, de su luz y de la vida que lo recorrerá. Sobre esa base trabajamos la proporción, la materia y el detalle, hasta que el espacio adquiere sentido y permanencia. Dirigimos personalmente cada obra, con presencia semanal y un seguimiento riguroso desde el primer trazo hasta la entrega de llaves.',
    en: 'Every commission begins with attentive listening —to the site, to its light, to the life that will move through it. On that foundation we refine proportion, material and detail until the space acquires meaning and permanence. We personally lead every project, with weekly on-site presence and rigorous oversight from the first line to the handover of keys.'
  },
  'home.philosophy.signature': {
    es: 'Mª de los Ángeles Pérez Cabrera · Arquitecta directora',
    en: 'Mª de los Ángeles Pérez Cabrera · Principal architect'
  },
  'home.services.title': { es: 'Lo que hacemos', en: 'What we do' },
  'home.services.eyebrow': { es: 'Servicios', en: 'Services' },
  'home.services.subtitle': {
    es: 'Del primer boceto a la entrega de llaves. Un acompañamiento integral con criterio arquitectónico en cada decisión.',
    en: 'From the first sketch to handing over the keys. Full guidance with architectural criteria behind every decision.'
  },
  'home.services.architecture': { es: 'Arquitectura', en: 'Architecture' },
  'home.services.architecture.desc': {
    es: 'Obra nueva residencial en Mallorca. Viviendas unifamiliares, adosadas y promociones que dialogan con el paisaje.',
    en: 'New residential construction in Mallorca. Detached houses, townhouses and developments that dialogue with the landscape.'
  },
  'home.services.reforms': { es: 'Reformas integrales', en: 'Full renovations' },
  'home.services.reforms.desc': {
    es: 'Transformar espacios existentes con criterio arquitectónico. Distribuciones nuevas, materiales cuidados, dirección de obra completa.',
    en: 'Transforming existing spaces with architectural criteria. New layouts, curated materials, full construction management.'
  },
  'home.services.interiorismo': { es: 'Interiorismo', en: 'Interior design' },
  'home.services.interiorismo.desc': {
    es: 'Selección de acabados, mobiliario y detalles que dan carácter y coherencia a cada espacio.',
    en: 'Selection of finishes, furniture and details that give character and coherence to every space.'
  },
  'home.methodology.title': { es: 'Cómo trabajamos', en: 'How we work' },
  'home.methodology.eyebrow': { es: 'Metodología', en: 'Method' },
  'home.methodology.subtitle': {
    es: 'Un proceso claro en seis fases, con presencia semanal en obra y comunicación constante.',
    en: 'A clear six-phase process, with weekly on-site presence and constant communication.'
  },
  'home.cta.title': { es: 'Todo proyecto comienza con una conversación', en: 'Every project begins with a conversation' },
  'home.cta.button1': { es: 'Cuéntanos tu proyecto', en: 'Tell us about your project' },
  'home.cta.button2': { es: 'Solicitar una reunión', en: 'Request a meeting' },

  // Studio
  'studio.title': { es: 'Estudio', en: 'Studio' },
  'studio.subtitle': {
    es: 'Un estudio que acompaña. Desde la primera conversación hasta el último detalle.',
    en: 'A studio that accompanies. From the first conversation to the last detail.'
  },
  'studio.philosophy.title': { es: 'Nuestra manera de trabajar', en: 'Our way of working' },
  'studio.philosophy.p1': {
    es: 'Pérez Cabrera Arquitectos es un estudio de arquitectura con sede en Palma de Mallorca, fundado por Mª de los Ángeles Pérez Cabrera. Con más de una década desarrollando proyectos en la isla, el estudio se ha consolidado como referencia en vivienda contemporánea y reforma integral en Mallorca.',
    en: 'Pérez Cabrera Arquitectos is an architecture studio based in Palma de Mallorca, founded by Mª de los Ángeles Pérez Cabrera. With over a decade developing projects on the island, the studio has established itself as a reference in contemporary housing and full renovation in Mallorca.'
  },
  'studio.philosophy.p2': {
    es: 'Cada proyecto recibe atención directa y personal. No delegamos: Mariángeles dirige, proyecta y supervisa cada obra con presencia semanal y trato cercano con clientes, constructora y proveedores.',
    en: 'Every project receives direct, personal attention. We don\'t delegate: Mariángeles leads, designs and oversees every project with weekly presence and close interaction with clients, builders and suppliers.'
  },
  'studio.mallorca.title': { es: 'Mallorca', en: 'Mallorca' },
  'studio.mallorca.text': {
    es: 'Llevamos más de una década proyectando en esta isla. Conocemos su normativa, sus materiales autóctonos —la piedra, el marés, la madera— y sobre todo, su luz. Cada proyecto busca ese equilibrio entre la tradición constructiva mediterránea y la arquitectura contemporánea.',
    en: 'We have been designing on this island for over a decade. We know its regulations, its native materials —stone, marés sandstone, wood— and above all, its light. Every project seeks that balance between Mediterranean building tradition and contemporary architecture.'
  },

  // Methodology
  'method.title': { es: 'Cómo trabajamos', en: 'How we work' },
  'method.subtitle': {
    es: 'Un proceso claro, cercano y transparente. Seis fases que nos llevan de la idea al espacio habitado.',
    en: 'A clear, close and transparent process. Six phases that take us from idea to inhabited space.'
  },
  'method.phase1.title': { es: 'Escuchar', en: 'Listen' },
  'method.phase1.subtitle': { es: 'Visita y toma de datos', en: 'Site visit and data collection' },
  'method.phase1.text': {
    es: 'Visitamos el lugar, escuchamos cómo vives y qué necesitas. Tomamos medidas, fotografías y toda la información que define el punto de partida del proyecto.',
    en: 'We visit the site, listen to how you live and what you need. We take measurements, photographs and all the information that defines the project\'s starting point.'
  },
  'method.phase2.title': { es: 'Proponer', en: 'Propose' },
  'method.phase2.subtitle': { es: 'Levantamiento y propuesta', en: 'Survey and proposal' },
  'method.phase2.text': {
    es: 'Elaboramos el levantamiento del estado actual y presentamos una propuesta de distribución y concepto que responde a tu forma de vivir.',
    en: 'We prepare the survey of the current state and present a layout and concept proposal that responds to your way of living.'
  },
  'method.phase3.title': { es: 'Definir', en: 'Define' },
  'method.phase3.subtitle': { es: 'Reuniones, materiales y proveedores', en: 'Meetings, materials and suppliers' },
  'method.phase3.text': {
    es: 'Reuniones de definición, visitas a centros de materiales y proveedores, elección de acabados, carpinterías, iluminación y cada detalle. Te acompañamos en cada decisión.',
    en: 'Definition meetings, visits to material centres and suppliers, selection of finishes, joinery, lighting and every detail. We accompany you in every decision.'
  },
  'method.phase4.title': { es: 'Proyectar', en: 'Project' },
  'method.phase4.subtitle': { es: 'Proyecto técnico y licencias', en: 'Technical project and permits' },
  'method.phase4.text': {
    es: 'Redactamos el proyecto básico y de ejecución, y gestionamos la obtención de licencia de obras ante el ayuntamiento correspondiente.',
    en: 'We draft the basic and execution project, and manage the building permit process with the corresponding municipality.'
  },
  'method.phase5.title': { es: 'Construir', en: 'Build' },
  'method.phase5.subtitle': { es: 'Dirección de obra', en: 'Construction management' },
  'method.phase5.text': {
    es: 'Dirigimos la obra con presencia semanal: marcado de demoliciones, supervisión de instalaciones, tabiquería, revestimientos y cada fase constructiva. Control de calidad continuo.',
    en: 'We manage the construction with weekly presence: marking demolitions, supervising installations, partition walls, cladding and every construction phase. Continuous quality control.'
  },
  'method.phase6.title': { es: 'Entregar', en: 'Deliver' },
  'method.phase6.subtitle': { es: 'Acabados y entrega', en: 'Finishes and handover' },
  'method.phase6.text': {
    es: 'Los últimos detalles marcan la diferencia. Supervisamos la colocación de cada material, cada mecanismo, cada punto de luz, hasta la entrega final.',
    en: 'The last details make the difference. We supervise the installation of every material, every switch, every light point, until the final handover.'
  },

  // Contact
  'contact.eyebrow': { es: 'Contacto', en: 'Contact' },
  'contact.form.heading': { es: 'Cuéntanos tu proyecto', en: 'Tell us about your project' },
  'contact.form.note': {
    es: 'Respondemos personalmente en un plazo de 24–48 horas laborables.',
    en: 'We reply personally within 24–48 business hours.'
  },
  'contact.title': { es: 'Hablemos de tu proyecto', en: 'Let\'s talk about your project' },
  'contact.subtitle': {
    es: 'Cuéntanos qué tienes en mente. Sin compromiso, con total confidencialidad.',
    en: 'Tell us what you have in mind. No commitment, complete confidentiality.'
  },
  'contact.name': { es: 'Nombre', en: 'Name' },
  'contact.email': { es: 'Email', en: 'Email' },
  'contact.phone': { es: 'Teléfono', en: 'Phone' },
  'contact.projectType': { es: 'Tipo de proyecto', en: 'Project type' },
  'contact.location': { es: 'Ubicación', en: 'Location' },
  'contact.budget': { es: 'Presupuesto orientativo', en: 'Approximate budget' },
  'contact.message': { es: 'Mensaje', en: 'Message' },
  'contact.gdpr': {
    es: 'He leído y acepto la política de privacidad. Los datos facilitados serán tratados para gestionar tu consulta.',
    en: 'I have read and accept the privacy policy. The data provided will be processed to manage your inquiry.'
  },
  'contact.send': { es: 'Enviar mensaje', en: 'Send message' },
  'contact.sending': { es: 'Enviando...', en: 'Sending...' },
  'contact.success.title': { es: 'Mensaje enviado', en: 'Message sent' },
  'contact.success.text': {
    es: 'Gracias por contactarnos. Te responderemos lo antes posible.',
    en: 'Thank you for contacting us. We will respond as soon as possible.'
  },
  'contact.whatsapp': { es: 'Escribir por WhatsApp', en: 'Write on WhatsApp' },
  'contact.visit': { es: 'Visítanos', en: 'Visit us' },
  'contact.projectTypes.new': { es: 'Obra nueva', en: 'New construction' },
  'contact.projectTypes.reform': { es: 'Reforma integral', en: 'Full renovation' },
  'contact.projectTypes.partial': { es: 'Reforma parcial', en: 'Partial renovation' },
  'contact.projectTypes.interior': { es: 'Interiorismo', en: 'Interior design' },
  'contact.projectTypes.technical': { es: 'Servicios técnicos', en: 'Technical services' },
  'contact.projectTypes.other': { es: 'Otro', en: 'Other' },
  'contact.budgetRanges.0': { es: 'Menos de 100.000 €', en: 'Less than €100,000' },
  'contact.budgetRanges.1': { es: '100.000 – 250.000 €', en: '€100,000 – €250,000' },
  'contact.budgetRanges.2': { es: '250.000 – 500.000 €', en: '€250,000 – €500,000' },
  'contact.budgetRanges.3': { es: '500.000 – 1.000.000 €', en: '€500,000 – €1,000,000' },
  'contact.budgetRanges.4': { es: 'Más de 1.000.000 €', en: 'More than €1,000,000' },
  'contact.budgetRanges.5': { es: 'Prefiero no indicarlo', en: 'Prefer not to say' },

  // Services
  'services.title': { es: 'Servicios', en: 'Services' },
  'services.subtitle': {
    es: 'Acompañamiento arquitectónico completo. Desde la idea hasta el espacio habitado.',
    en: 'Complete architectural accompaniment. From the idea to the inhabited space.'
  },
  'services.new.title': { es: 'Obra nueva', en: 'New construction' },
  'services.reforms.title': { es: 'Reformas integrales', en: 'Full renovations' },
  'services.interior.title': { es: 'Interiorismo', en: 'Interior design' },
  'services.technical.title': { es: 'Servicios técnicos', en: 'Technical services' },

  // Projects
  'projects.title': { es: 'Proyectos', en: 'Projects' },
  'projects.subtitle': {
    es: 'Una selección de trabajos realizados en Mallorca. Cada uno, una historia.',
    en: 'A selection of work carried out in Mallorca. Each one, a story.'
  },
  'projects.all': { es: 'Todos', en: 'All' },
  'projects.new': { es: 'Obra nueva', en: 'New construction' },
  'projects.reform': { es: 'Reformas', en: 'Renovations' },
  'projects.next': { es: 'Siguiente proyecto', en: 'Next project' },
  'projects.back': { es: 'Volver a proyectos', en: 'Back to projects' },
  'projects.location': { es: 'Ubicación', en: 'Location' },
  'projects.year': { es: 'Año', en: 'Year' },
  'projects.status': { es: 'Estado', en: 'Status' },
  'projects.category': { es: 'Categoría', en: 'Category' },

  // Journal
  'journal.title': { es: 'Journal', en: 'Journal' },
  'journal.subtitle': {
    es: 'Reflexiones sobre arquitectura, materiales, procesos y la vida en Mallorca.',
    en: 'Reflections on architecture, materials, processes and life in Mallorca.'
  },
  'journal.readmore': { es: 'Leer artículo', en: 'Read article' },
  'journal.related': { es: 'Artículos relacionados', en: 'Related articles' },

  // FAQ
  'faq.title': { es: 'Preguntas frecuentes', en: 'Frequently asked questions' },
  'faq.subtitle': {
    es: 'Respuestas a las dudas más habituales sobre procesos, plazos y honorarios.',
    en: 'Answers to the most common questions about processes, timelines and fees.'
  },

  // Footer
  'footer.cta': { es: 'Todo proyecto comienza con una conversación', en: 'Every project begins with a conversation' },
  'footer.rights': { es: 'Todos los derechos reservados', en: 'All rights reserved' },
  'footer.legal': { es: 'Aviso legal', en: 'Legal notice' },
  'footer.privacy': { es: 'Privacidad', en: 'Privacy' },
  'footer.cookies': { es: 'Cookies', en: 'Cookies' },

  // 404
  'notfound.title': { es: 'Página no encontrada', en: 'Page not found' },
  'notfound.text': {
    es: 'El espacio que buscas no existe o ha sido reubicado.',
    en: 'The space you are looking for does not exist or has been relocated.'
  },
  'notfound.back': { es: 'Volver al inicio', en: 'Back to home' },

  // About
  'about.title': { es: 'Mª de los Ángeles Pérez Cabrera', en: 'Mª de los Ángeles Pérez Cabrera' },
  'about.role': { es: 'Arquitecta · N.º Col. 687.820', en: 'Architect · Reg. No. 687.820' },
  'about.p1': {
    es: 'Llegué a Mallorca en 2013. Desde entonces, la isla, su luz y sus materiales han definido mi manera de proyectar. Después de unos primeros años colaborando con otro compañero, desde 2018 dirijo el estudio en solitario.',
    en: 'I arrived in Mallorca in 2013. Since then, the island, its light and its materials have defined the way I design. After a few initial years collaborating with a colleague, since 2018 I have been running the studio on my own.'
  },
  'about.p2': {
    es: 'Mi trabajo consiste en escuchar, entender cómo vive cada persona y traducir eso en espacios que funcionen y emocionen. No delego: estoy en cada reunión, en cada visita a obra, en cada decisión de materiales. Creo en el trato directo y en la confianza que se construye proyecto a proyecto.',
    en: 'My work consists of listening, understanding how each person lives and translating that into spaces that work and move. I don\'t delegate: I\'m at every meeting, every site visit, every material decision. I believe in direct interaction and in the trust that is built project by project.'
  },
  'about.p3': {
    es: 'Cada proyecto es distinto porque cada cliente lo es. Lo que permanece es el compromiso con la calidad, el detalle y el acompañamiento completo.',
    en: 'Every project is different because every client is. What remains is the commitment to quality, detail and complete accompaniment.'
  },
};

export function t(key: string, lang: Lang): string {
  return dict[key]?.[lang] ?? dict[key]?.['es'] ?? key;
}

export function getLangFromPath(pathname: string): Lang {
  if (pathname?.startsWith?.('/en')) return 'en';
  return 'es';
}
