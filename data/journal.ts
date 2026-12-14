export interface JournalArticle {
  slug: string;
  title: { es: string; en: string };
  excerpt: { es: string; en: string };
  category: { es: string; en: string };
  date: string;
  coverImage: string;
  content: { es: string; en: string };
}

export const articles: JournalArticle[] = [
  {
    slug: 'fases-reforma-integral',
    title: {
      es: 'Las fases de una reforma integral',
      en: 'The phases of a full renovation',
    },
    excerpt: {
      es: 'De la toma de datos a la entrega de llaves: qué esperar en cada etapa de una reforma integral en Mallorca.',
      en: 'From data collection to key handover: what to expect at each stage of a full renovation in Mallorca.',
    },
    category: { es: 'Reformas', en: 'Renovations' },
    date: '2026-03-15',
    coverImage: '/reforma_palma/rp_resultado_01.jpg',
    content: {
      es: `Una reforma integral transforma por completo un espacio existente. No se trata solo de cambiar acabados: implica repensar la distribución, las instalaciones, los materiales y cada detalle que hace que un lugar funcione y emocione.\n\n## 1. Toma de datos y escucha\n\nTodo empieza con una visita al inmueble. Medimos, fotografiamos y, sobre todo, escuchamos: cómo vive el cliente, qué necesita, qué le incomoda del espacio actual. Esta fase es la base de todo lo que vendrá después.\n\n## 2. Propuesta de distribución\n\nCon los datos recogidos, elaboramos una o varias propuestas de nueva distribución. Buscamos optimizar los espacios, aprovechar la luz natural y crear flujos de circulación lógicos. El cliente participa activamente en esta fase.\n\n## 3. Definición de materiales y acabados\n\nAcompañamos al cliente a centros de materiales y proveedores. Juntos elegimos pavimentos, revestimientos, carpinterías, sanitarios, griffería, mecanismos eléctricos e iluminación. Cada elección se documenta y se integra en el proyecto.\n\n## 4. Proyecto técnico y licencias\n\nRedactamos el proyecto de ejecución con todos los detalles constructivos, y tramitamos la licencia de obras ante el ayuntamiento cuando es necesaria.\n\n## 5. Obra\n\nDirigimos la obra con presencia semanal. Marcamos demoliciones en el propio inmueble, supervisamos instalaciones (electricidad, fontanería, climatización), tabiquería, revestimientos y cada fase. El control de calidad es continuo.\n\n## 6. Acabados y entrega\n\nLos últimos detalles marcan la diferencia: la colocación del último interruptor, el ajuste de las puertas, la limpieza final. Supervisamos cada elemento hasta la entrega de llaves.\n\nUna reforma integral bien planificada y dirigida transforma no solo el espacio, sino la calidad de vida de quien lo habita.`,
      en: `A full renovation completely transforms an existing space. It's not just about changing finishes: it means rethinking the layout, installations, materials and every detail that makes a place work and move.\n\n## 1. Data collection and listening\n\nEverything starts with a site visit. We measure, photograph and, above all, listen: how the client lives, what they need, what bothers them about the current space. This phase is the foundation of everything that follows.\n\n## 2. Layout proposal\n\nWith the collected data, we prepare one or more new layout proposals. We seek to optimise spaces, take advantage of natural light and create logical circulation flows. The client actively participates in this phase.\n\n## 3. Materials and finishes definition\n\nWe accompany the client to material centres and suppliers. Together we choose flooring, cladding, joinery, sanitaryware, taps, electrical fittings and lighting. Every choice is documented and integrated into the project.\n\n## 4. Technical project and permits\n\nWe draft the execution project with all construction details, and process the building permit with the municipality when required.\n\n## 5. Construction\n\nWe manage the build with weekly presence. We mark demolitions on-site, supervise installations (electrical, plumbing, HVAC), partition walls, finishes and every phase. Quality control is continuous.\n\n## 6. Finishes and handover\n\nThe last details make the difference: placing the last switch, adjusting doors, final cleaning. We supervise every element until key handover.\n\nA well-planned and managed full renovation transforms not only the space, but the quality of life of those who inhabit it.`,
    },
  },
  {
    slug: 'construir-paisaje-mallorca',
    title: {
      es: 'Construir en el paisaje de Mallorca: luz, piedra y Mediterráneo',
      en: 'Building in the Mallorcan landscape: light, stone and the Mediterranean',
    },
    excerpt: {
      es: 'Cómo la arquitectura contemporánea puede dialogar con la tradición constructiva y el paisaje de la isla.',
      en: 'How contemporary architecture can dialogue with the building tradition and landscape of the island.',
    },
    category: { es: 'Arquitectura', en: 'Architecture' },
    date: '2026-01-20',
    coverImage: '/campos/campos_ext_03.jpg',
    content: {
      es: `Mallorca tiene una identidad constructiva propia. La piedra de marés, las cubiertas de teja árabe, los muros de piedra seca, las persianas mallorquinas: materiales y elementos que han definido la arquitectura de la isla durante siglos.\n\nProyectar aquí no significa copiar lo antiguo ni ignorarlo. Significa entender el lugar, su clima, su luz —esa luz mediterránea que lo baña todo— y responder con un lenguaje contemporáneo que respete la esencia del paisaje.\n\n## La luz como material\n\nLa orientación de cada hueco, la proporción de las ventanas, la profundidad de los porches: todo responde a cómo entra la luz en cada estancia y en cada momento del día. En Mallorca, la luz es un material más del proyecto.\n\n## Materiales autóctonos\n\nLa piedra natural de la isla, la madera, el marés, los tonos tierra: estos materiales envejecen bien, conectan la construcción con su entorno y aportan una calidez que los acabados industriales no consiguen.\n\n## Continuidad interior–exterior\n\nEl clima permite vivir al aire libre gran parte del año. Las pérgolas, porches y terrazas no son un añadido: son parte esencial del proyecto, extensiones naturales de la vivienda.\n\n## Paisajismo integrado\n\nLa vegetación autóctona, las piscinas integradas en el terreno y los muros de piedra que delimitan sin cerrar: el paisajismo completa la arquitectura y la ancla al lugar.\n\nConstruir en Mallorca es un privilegio y una responsabilidad. Cada proyecto es una oportunidad de sumar, no de restar, al paisaje de la isla.`,
      en: `Mallorca has its own building identity. Marés sandstone, Arabic tile roofs, dry stone walls, Mallorcan shutters: materials and elements that have defined the island's architecture for centuries.\n\nDesigning here doesn't mean copying the old or ignoring it. It means understanding the place, its climate, its light —that Mediterranean light that bathes everything— and responding with a contemporary language that respects the essence of the landscape.\n\n## Light as a material\n\nThe orientation of every opening, the proportion of windows, the depth of porches: everything responds to how light enters each room at each moment of the day. In Mallorca, light is one more project material.\n\n## Native materials\n\nThe island's natural stone, wood, marés sandstone, earth tones: these materials age well, connect the building to its surroundings and provide a warmth that industrial finishes cannot achieve.\n\n## Interior–exterior continuity\n\nThe climate allows outdoor living for much of the year. Pergolas, porches and terraces are not an add-on: they are an essential part of the project, natural extensions of the home.\n\n## Integrated landscaping\n\nNative vegetation, pools integrated into the terrain and stone walls that enclose without closing: landscaping completes the architecture and anchors it to the place.\n\nBuilding in Mallorca is a privilege and a responsibility. Every project is an opportunity to add, not subtract, from the island's landscape.`,
    },
  },
  {
    slug: 'obra-nueva-o-reforma',
    title: {
      es: 'Obra nueva o reforma: cómo decidir',
      en: 'New build or renovation: how to decide',
    },
    excerpt: {
      es: 'Los factores clave que determinan si conviene construir desde cero o transformar lo existente.',
      en: 'The key factors that determine whether to build from scratch or transform what exists.',
    },
    category: { es: 'Arquitectura', en: 'Architecture' },
    date: '2025-11-10',
    coverImage: '/montuiri/montuiri_01.jpg',
    content: {
      es: `Es una de las primeras preguntas que nos plantean muchos clientes: ¿merece la pena reformar o es mejor tirar y construir nuevo? No hay una respuesta universal, pero sí hay factores objetivos que ayudan a tomar la decisión.\n\n## El estado de la estructura\n\nSi la estructura existente está en buen estado (cimentación, forjados, pilares), una reforma integral puede ser más económica que demoler y reconstruir. Si hay patologías graves, la obra nueva puede ser la opción más sensata.\n\n## La normativa urbanística\n\nEn Mallorca, la normativa es muy relevante. Hay parcelas en suelo rústico donde se puede construir con condiciones específicas (ocupación, volumen, alturas). En casco urbano, la edificabilidad puede estar ya agotada y solo queda reformar.\n\n## Las necesidades del programa\n\nSi la vivienda existente puede albergar la distribución que necesitas —con los cambios adecuados— la reforma es viable. Si el programa es radicalmente distinto (más superficie, más alturas, otra orientación), la obra nueva da más libertad.\n\n## Plazos y costes\n\nUna reforma integral de cierto alcance puede tener costes similares a una obra nueva pequeña. Pero en reforma siempre hay un margen de incertidumbre mayor: al abrir muros pueden aparecer sorpresas.\n\n## El valor de lo existente\n\nA veces, un edificio tiene valor constructivo, histórico o emocional que merece ser preservado y puesto en valor. Una reforma inteligente puede conservar la esencia y añadir lo que falta.\n\nLo ideal es analizar cada caso con un profesional antes de decidir. Una visita al inmueble y un estudio previo permiten tomar la decisión con criterio.`,
      en: `It's one of the first questions many clients ask: is it worth renovating or better to demolish and build new? There's no universal answer, but there are objective factors that help make the decision.\n\n## The state of the structure\n\nIf the existing structure is in good condition (foundations, floors, columns), a full renovation can be more economical than demolishing and rebuilding. If there are serious pathologies, new construction may be the most sensible option.\n\n## Planning regulations\n\nIn Mallorca, regulations are very relevant. There are plots on rural land where you can build under specific conditions (footprint, volume, heights). In urban areas, buildable area may already be exhausted and only renovation remains.\n\n## Programme needs\n\nIf the existing home can accommodate the layout you need —with the right changes— renovation is viable. If the programme is radically different (more area, more floors, different orientation), new construction gives more freedom.\n\n## Timelines and costs\n\nA full renovation of a certain scope can have costs similar to a small new build. But in renovation there is always a greater margin of uncertainty: surprises can appear when opening walls.\n\n## The value of what exists\n\nSometimes a building has construction, historical or emotional value worth preserving and enhancing. A smart renovation can keep the essence and add what's missing.\n\nIdeally, each case should be analysed with a professional before deciding. A site visit and preliminary study allow an informed decision.`,
    },
  },
  {
    slug: 'elegir-arquitecto-mallorca',
    title: {
      es: 'Cómo elegir arquitecto en Mallorca',
      en: 'How to choose an architect in Mallorca',
    },
    excerpt: {
      es: 'Criterios prácticos para seleccionar al profesional adecuado para tu proyecto en la isla.',
      en: 'Practical criteria for selecting the right professional for your project on the island.',
    },
    category: { es: 'Arquitectura', en: 'Architecture' },
    date: '2025-09-05',
    coverImage: '/brand/retrato_mariangeles.jpg',
    content: {
      es: `Elegir arquitecto es una decisión importante. Es la persona que va a traducir cómo quieres vivir en un espacio construido, y con quien vas a compartir un proceso que puede durar meses o años. Algunos criterios que pueden ayudar:\n\n## Experiencia local\n\nMallorca tiene su propia normativa, sus procedimientos municipales y sus particularidades constructivas. Un profesional con experiencia en la isla conoce los plazos reales de tramitación, los materiales disponibles y las empresas constructoras de la zona.\n\n## Proyectos realizados\n\nRevisa el portfolio del arquitecto. No busques que haga exactamente lo mismo que ya ha hecho: busca coherencia, calidad en la ejecución y atención al detalle. Las fotos de obra terminada dicen más que los renders.\n\n## Forma de trabajar\n\nPregúntale cómo es su proceso, cuántas reuniones habrá, si visita la obra regularmente, si acompaña en la elección de materiales. La forma de trabajar define la experiencia del cliente tanto como el resultado final.\n\n## Comunicación\n\nLa comunicación clara y fluida es esencial. Un buen arquitecto explica, escucha y responde. La confianza se construye en la conversación.\n\n## Honorarios\n\nLos honorarios de un arquitecto en Mallorca se personalizan según el alcance del proyecto. Desconfía de presupuestos excesivamente bajos: pueden significar menos dedicación, menos visitas de obra o un proyecto menos detallado.\n\nLo más práctico es tener una primera conversación sin compromiso. En esa reunión se percibe la química, la forma de entender el proyecto y si hay un encaje profesional.`,
      en: `Choosing an architect is an important decision. They are the person who will translate how you want to live into a built space, and with whom you will share a process that can last months or years. Some criteria that can help:\n\n## Local experience\n\nMallorca has its own regulations, municipal procedures and construction particularities. A professional with experience on the island knows the real processing timelines, available materials and local construction companies.\n\n## Completed projects\n\nReview the architect's portfolio. Don't look for them to do exactly what they've done before: look for coherence, execution quality and attention to detail. Photos of completed work say more than renders.\n\n## Way of working\n\nAsk about their process, how many meetings there will be, whether they visit the site regularly, whether they accompany material selection. The way of working defines the client experience as much as the final result.\n\n## Communication\n\nClear and fluid communication is essential. A good architect explains, listens and responds. Trust is built in conversation.\n\n## Fees\n\nArchitect's fees in Mallorca are personalised according to the project scope. Be wary of excessively low quotes: they may mean less dedication, fewer site visits or a less detailed project.\n\nThe most practical approach is to have a first conversation with no commitment. In that meeting you sense the chemistry, the way of understanding the project and whether there's a professional fit.`,
    },
  },
  {
    slug: 'materiales-envejecen-bien',
    title: {
      es: 'Materiales que envejecen bien',
      en: 'Materials that age well',
    },
    excerpt: {
      es: 'Piedra, madera, marés: por qué elegimos materiales que ganan carácter con el tiempo.',
      en: 'Stone, wood, marés: why we choose materials that gain character over time.',
    },
    category: { es: 'Materiales', en: 'Materials' },
    date: '2025-06-22',
    coverImage: '/metodologia/mat_08_almacen_piedra_oscura.jpg',
    content: {
      es: `En arquitectura, los materiales no son solo una cuestión estética. Son la piel del edificio, lo que tocamos, lo que vemos envejecer, lo que conecta la construcción con su entorno.\n\n## Piedra natural\n\nLa piedra de Mallorca —el marés, la piedra caliza, la pizarra— envejece con dignidad. Las variaciones de tono, las marcas del tiempo, la pátina que adquiere: todo suma carácter. Un muro de piedra natural mejora con los años.\n\n## Madera maciza\n\nLa madera de roble, iróko o teka gana profundidad con el uso. Las vigas vistas, los pavimentos de madera maciza, las persianas mallorquinas: la madera aporta calidez y envejece de forma natural, sin necesidad de reemplazarla.\n\n## Acero y hierro\n\nLas carpinterías metálicas de acero o hierro lacado, bien ejecutadas, son prácticamente eternas. El acero cortén, que se oxida de forma controlada, es un ejemplo de material que envejece intencionadamente.\n\n## Cerámica artesanal\n\nLos pavimentos cerámicos hechos a mano, las baldosas hidráulicas, los gres porcelánicos de calidad: son materiales que resisten el paso del tiempo con gracia.\n\n## Lo que evitamos\n\nMateriales que imitan otros materiales (laminados que imitan madera, porcelánicos que imitan mármol) pueden parecer correctos al principio, pero su envejecimiento los delata. Preferimos lo auténtico, aunque cueste un poco más.\n\nElegir materiales que envejecen bien es una inversión a largo plazo. Es construir algo que no solo funcione hoy, sino que mejore con el tiempo.`,
      en: `In architecture, materials are not just an aesthetic question. They are the building's skin, what we touch, what we watch age, what connects the construction to its surroundings.\n\n## Natural stone\n\nMallorca's stone —marés sandstone, limestone, slate— ages with dignity. The tone variations, the marks of time, the patina it acquires: it all adds character. A natural stone wall improves with years.\n\n## Solid wood\n\nOak, iroko or teak wood gains depth with use. Exposed beams, solid wood floors, Mallorcan shutters: wood brings warmth and ages naturally, without needing replacement.\n\n## Steel and iron\n\nSteel or lacquered iron metal joinery, well executed, is practically eternal. Corten steel, which oxidises in a controlled way, is an example of a material that ages intentionally.\n\n## Artisan ceramics\n\nHandmade ceramic floors, hydraulic tiles, quality porcelain stoneware: these are materials that withstand the passage of time with grace.\n\n## What we avoid\n\nMaterials that imitate other materials (laminates imitating wood, porcelain imitating marble) may look fine at first, but their ageing gives them away. We prefer the authentic, even if it costs a bit more.\n\nChoosing materials that age well is a long-term investment. It means building something that not only works today, but improves over time.`,
    },
  },
];

export function getArticleBySlug(slug: string): JournalArticle | undefined {
  return articles?.find?.((a: JournalArticle) => a?.slug === slug);
}

export function getRelatedArticles(currentSlug: string, limit: number = 3): JournalArticle[] {
  return articles?.filter?.((a: JournalArticle) => a?.slug !== currentSlug)?.slice?.(0, limit) ?? [];
}
