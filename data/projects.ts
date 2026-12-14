export interface ProjectImage {
  src: string;
  alt: string;
  isVertical?: boolean;
}

export interface Project {
  slug: string;
  number: string;
  title: { es: string; en: string };
  subtitle?: { es: string; en: string };
  location: { es: string; en: string };
  year?: string;
  status: { es: string; en: string };
  category: { es: string; en: string };
  categorySlug: string;
  coverImage: string;
  description?: { es: string; en: string };
  images: ProjectImage[];
  featured: boolean;
}

export const projects: Project[] = [
  {
    slug: 'campos',
    number: '01',
    title: { es: 'Vivienda unifamiliar en suelo rústico', en: 'Detached house on rural land' },
    subtitle: { es: 'Campos', en: 'Campos' },
    location: { es: 'Campos, Mallorca', en: 'Campos, Mallorca' },
    year: '2023',
    status: { es: 'Entregada', en: 'Completed' },
    category: { es: 'Obra nueva', en: 'New construction' },
    categorySlug: 'obra-nueva',
    coverImage: '/campos/campos_ext_08_c.jpg',
    description: {
      es: 'Vivienda de una sola planta al máximo de ocupación normativa, con cubiertas inclinadas de teja árabe y techos de vigas de madera vistas. El volumen principal alberga las zonas de día diáfanas, con una ventana en esquina como elemento protagonista. Una pérgola exterior con cocina de verano y zona de estar complementa la vida al aire libre. Un segundo volumen acoge tres dormitorios tipo master, con el principal dotado de vestidor y baño en suite. Detalles en piedra natural, piscina tipo playa, paisajismo cuidado y volumen auxiliar de garaje completan el conjunto.',
      en: 'A single-storey house at the maximum normative footprint, with pitched Arabic tile roofs and exposed wooden beam ceilings. The main volume houses the open-plan day areas, with a corner window as the protagonist element. An exterior pergola with summer kitchen and lounge area complements outdoor living. A second volume accommodates three master-type bedrooms, with the principal one featuring a walk-in wardrobe and en-suite bathroom. Natural stone details, a beach-entry pool, curated landscaping and an auxiliary garage volume complete the ensemble.'
    },
    images: [
      { src: '/campos/campos_ext_01_c.jpg', alt: 'Vivienda en Campos — fachada de piedra iluminada de noche' },
      { src: '/campos/campos_ext_08_c.jpg', alt: 'Vivienda en Campos — olivo, pérgola y cocina de verano' },
      { src: '/campos/campos_int_10.jpg', alt: 'Campos — salón diáfano con vigas de madera vistas' },
      { src: '/campos/campos_int_07.jpg', alt: 'Campos — comedor abierto a la cocina' },
      { src: '/campos/campos_int_11.jpg', alt: 'Campos — comedor bajo cubierta inclinada' },
      { src: '/campos/campos_int_15.jpg', alt: 'Campos — comedor con luz natural' },
      { src: '/campos/campos_int_08.jpg', alt: 'Campos — zona de estar' },
      { src: '/campos/campos_int_09.jpg', alt: 'Campos — salón con chimenea de obra' },
      { src: '/campos/campos_int_12.jpg', alt: 'Campos — salón y cocina en continuidad' },
      { src: '/campos/campos_int_13.jpg', alt: 'Campos — estar hacia la cocina' },
      { src: '/campos/campos_int_14.jpg', alt: 'Campos — estar abierto al porche' },
      { src: '/campos/campos_int_16.jpg', alt: 'Campos — comedor junto a la cocina' },
      { src: '/campos/campos_int_17.jpg', alt: 'Campos — sofá y obra de arte' },
      { src: '/campos/campos_int_18.jpg', alt: 'Campos — salón luminoso' },
      { src: '/campos/campos_int_19.jpg', alt: 'Campos — zona de estar contemporánea' },
      { src: '/campos/campos_int_20.jpg', alt: 'Campos — detalle del salón' },
      { src: '/campos/campos_int_21.jpg', alt: 'Campos — estar con chimenea' },
      { src: '/campos/campos_int_22.jpg', alt: 'Campos — salón bajo vigas de madera' },
      { src: '/campos/campos_int_03.jpg', alt: 'Campos — dormitorio principal' },
      { src: '/campos/campos_int_04.jpg', alt: 'Campos — dormitorio con cabecero de listones' },
      { src: '/campos/campos_int_05.jpg', alt: 'Campos — dormitorio con ventana a los campos' },
      { src: '/campos/campos_int_06.jpg', alt: 'Campos — distribuidor iluminado' },
    ],
    featured: true,
  },
  {
    slug: 'santa-margalida',
    number: '02',
    title: { es: 'Viviendas en Santa Margalida', en: 'Houses in Santa Margalida' },
    subtitle: { es: 'Santa Margalida', en: 'Santa Margalida' },
    location: { es: 'Santa Margalida, Mallorca', en: 'Santa Margalida, Mallorca' },
    status: { es: 'Entregada', en: 'Completed' },
    category: { es: 'Obra nueva', en: 'New construction' },
    categorySlug: 'obra-nueva',
    coverImage: '/santa_margalida/sm_ext_05.jpg',
    description: {
      es: 'Promoción de viviendas de volumétrica cúbica blanca contemporánea. Fachadas lisas con celosías de lamas oscuras, interiores con luz cenital, escaleras metálicas negras, piscina y paisajismo mediterráneo con olivos.',
      en: 'A development of contemporary white cubic volumetric houses. Smooth facades with dark louvre screens, interiors with overhead natural light, black metal staircases, swimming pool and Mediterranean landscaping with olive trees.'
    },
    images: [
      { src: '/santa_margalida/sm_ext_05.jpg', alt: 'Santa Margalida — volumen cúbico blanco con piscina' },
      { src: '/santa_margalida/sm_ext_07.jpg', alt: 'Santa Margalida — fachada contemporánea y piscina' },
      { src: '/santa_margalida/sm_ext_06.jpg', alt: 'Santa Margalida — patio y lámina de agua' },
      { src: '/santa_margalida/sm_ext_08.jpg', alt: 'Santa Margalida — olivo junto a la vivienda' },
      { src: '/santa_margalida/sm_ext_09.jpg', alt: 'Santa Margalida — terraza y grandes ventanales' },
      { src: '/santa_margalida/sm_ext_13.jpg', alt: 'Santa Margalida — comedor interior' },
      { src: '/santa_margalida/sm_int_04.jpg', alt: 'Santa Margalida — cocina con isla y taburetes' },
      { src: '/santa_margalida/sm_int_05.jpg', alt: 'Santa Margalida — baño con espejo retroiluminado' },
      { src: '/santa_margalida/sm_ext_18.jpg', alt: 'Santa Margalida — lucernario cenital' },
    ],
    featured: true,
  },
  {
    slug: 'reforma-palma',
    number: '03',
    title: { es: 'Reforma integral en Palma', en: 'Full renovation in Palma' },
    subtitle: { es: 'Palma', en: 'Palma' },
    location: { es: 'Palma de Mallorca', en: 'Palma de Mallorca' },
    year: '2023',
    status: { es: 'Terminada', en: 'Completed' },
    category: { es: 'Reforma', en: 'Renovation' },
    categorySlug: 'reformas',
    coverImage: '/reforma_palma/rp_resultado_01.jpg',
    description: {
      es: 'Reforma integral de una vivienda en un edificio plurifamiliar en Palma. Distribución abierta donde la cocina se encierra en una caja de vidrio con carpintería metálica negra tipo Crittall dentro del salón. Columna estructural de piedra vista conservada como protagonista. Cocina oscura antracita con isla de piedra sinterizada efecto mármol. Carpinterías y mecanismos seleccionados con el cliente en visitas a proveedores.',
      en: 'Full renovation of an apartment in a multi-family building in Palma. Open-plan layout where the kitchen is enclosed in a glass box with Crittall-style black metal framing within the living room. A structural stone column preserved as a focal element. Dark anthracite kitchen with a sintered stone island with marble effect. Joinery and fittings selected with the client during supplier visits.'
    },
    images: [
      { src: '/reforma_palma/rp_resultado_01.jpg', alt: 'Reforma Palma resultado final' },
      { src: '/reforma_palma/rp_resultado_02.jpg', alt: 'Reforma Palma salón' },
      { src: '/reforma_palma/rp_resultado_03.jpg', alt: 'Reforma Palma cocina' },
      { src: '/reforma_palma/rp_resultado_04.jpg', alt: 'Reforma Palma detalle' },
      { src: '/reforma_palma/rp_resultado_05.jpg', alt: 'Reforma Palma comedor' },
      { src: '/reforma_palma/rp_resultado_06.jpg', alt: 'Reforma Palma baño' },
      { src: '/reforma_palma/rp_resultado_07.jpg', alt: 'Reforma Palma dormitorio' },
      { src: '/reforma_palma/rp_resultado_noche_01.jpg', alt: 'Reforma Palma noche 1' },
      { src: '/reforma_palma/rp_resultado_noche_02.jpg', alt: 'Reforma Palma noche 2' },
      { src: '/reforma_palma/rp_proceso_demolicion_01.jpg', alt: 'Proceso demolición' },
      { src: '/reforma_palma/rp_proceso_demolicion_02.jpg', alt: 'Marcado demolición' },
      { src: '/reforma_palma/rp_proceso_demolicion_03.jpg', alt: 'Fase demoliciones' },
      { src: '/reforma_palma/rp_proceso_instalaciones_01.jpg', alt: 'Instalaciones' },
      { src: '/reforma_palma/rp_proceso_tabiqueria_01.jpg', alt: 'Tabiquería' },
      { src: '/reforma_palma/rp_proceso_tabiqueria_02.jpg', alt: 'Visita de obra 1' },
      { src: '/reforma_palma/rp_proceso_tabiqueria_03.jpg', alt: 'Visita de obra 2' },
      { src: '/reforma_palma/rp_proceso_cocina_01.jpg', alt: 'Montaje cocina' },
      { src: '/reforma_palma/rp_proceso_cocina_02.jpg', alt: 'Detalle cocina' },
      { src: '/reforma_palma/rp_proceso_acabados_01.jpg', alt: 'Acabados' },
    ],
    featured: true,
  },
  {
    slug: 'montuiri',
    number: '04',
    title: { es: 'Vivienda unifamiliar en suelo rústico', en: 'Detached house on rural land' },
    subtitle: { es: 'Montuïri', en: 'Montuïri' },
    location: { es: 'Montuïri, Mallorca', en: 'Montuïri, Mallorca' },
    status: { es: 'Licencias concedidas', en: 'Permits granted' },
    category: { es: 'Obra nueva', en: 'New construction' },
    categorySlug: 'obra-nueva',
    coverImage: '/montuiri/montuiri_01.jpg',
    description: {
      es: 'Dos volúmenes de cubiertas inclinadas —zonas de día y de noche— unidos por un tercer volumen-charnela de cubierta plana. Gran estar-comedor-cocina abierto al porche y la piscina. Tres dormitorios, el principal con vestidor y baño en suite. Materiales de la isla: piedra a junta seca, persianas mallorquinas de madera, tonos tierra y marés. Arquitectura mediterránea contemporánea en diálogo con el paisaje.',
      en: 'Two pitched-roof volumes —day and night zones— linked by a third flat-roof hinge volume. A large open-plan living-dining-kitchen opening onto the porch and pool. Three bedrooms, the master with walk-in wardrobe and en-suite bathroom. Island materials: dry-joint stone, wooden Mallorcan shutters, earth tones and marés sandstone. Contemporary Mediterranean architecture in dialogue with the landscape.'
    },
    images: Array.from({ length: 9 }, (_, i) => ({ src: `/montuiri/montuiri_${String(i + 1).padStart(2, '0')}.jpg`, alt: `Montuïri render ${i + 1}` })),
    featured: true,
  },
  {
    slug: 'santa-ponca',
    number: '05',
    title: { es: 'Vivienda unifamiliar aislada', en: 'Detached single-family house' },
    subtitle: { es: 'Santa Ponça', en: 'Santa Ponça' },
    location: { es: 'Santa Ponça, Calvià, Mallorca', en: 'Santa Ponça, Calvià, Mallorca' },
    status: { es: 'Licencia en tramitación', en: 'Permit in process' },
    category: { es: 'Obra nueva', en: 'New construction' },
    categorySlug: 'obra-nueva',
    coverImage: '/santa_ponca/sp_01.jpg',
    description: {
      es: 'Pieza arquitectónica contemporánea en planta baja, planta primera y sótano. Implantación en L con ligero quiebro adaptada a la topografía. Luz natural y continuidad interior–exterior. Planta baja con salón-comedor-cocina abierto, dormitorio principal en volumen independiente, aseo de cortesía y sala de televisión. Planta primera con tres dormitorios tipo master con baño propio y terrazas privadas. Dobles alturas en entrada y salón. Materiales autóctonos y estética mediterránea contemporánea.',
      en: 'A contemporary architectural piece on ground floor, first floor and basement. L-shaped footprint with a slight angle adapted to the topography. Natural light and interior–exterior continuity. Ground floor with open-plan living-dining-kitchen, master bedroom in an independent volume, guest bathroom and TV room. First floor with three master-type bedrooms each with private bathroom and terraces. Double heights at the entrance and living room. Native materials and contemporary Mediterranean aesthetic.'
    },
    images: Array.from({ length: 5 }, (_, i) => ({ src: `/santa_ponca/sp_${String(i + 1).padStart(2, '0')}.jpg`, alt: `Santa Ponça render ${i + 1}` })),
    featured: true,
  },
  {
    slug: 'genova',
    number: '06',
    title: { es: 'Vivienda unifamiliar entre medianeras', en: 'Terraced single-family house' },
    subtitle: { es: 'Génova', en: 'Génova' },
    location: { es: 'Génova, Palma de Mallorca', en: 'Génova, Palma de Mallorca' },
    status: { es: 'En construcción', en: 'Under construction' },
    category: { es: 'Obra nueva', en: 'New construction' },
    categorySlug: 'obra-nueva',
    coverImage: '/dossier_proyectos/genova/genova_00.jpg',
    description: {
      es: 'Vivienda unifamiliar entre medianeras en el barrio de Génova, actualmente en fase de construcción.',
      en: 'Terraced single-family house in the Génova neighbourhood, currently under construction.'
    },
    images: Array.from({ length: 3 }, (_, i) => ({ src: `/dossier_proyectos/genova/genova_${String(i).padStart(2, '0')}.jpg`, alt: `Génova render ${i + 1}` })),
    featured: true,
  },
  {
    slug: 'llucmajor',
    number: '07',
    title: { es: 'Promoción de 2 viviendas adosadas con piscina', en: 'Development of 2 semi-detached houses with pool' },
    subtitle: { es: 'Las Palmeras, Llucmajor', en: 'Las Palmeras, Llucmajor' },
    location: { es: 'Las Palmeras, Llucmajor, Mallorca', en: 'Las Palmeras, Llucmajor, Mallorca' },
    year: '2023',
    status: { es: 'Entregada', en: 'Completed' },
    category: { es: 'Obra nueva', en: 'New construction' },
    categorySlug: 'obra-nueva',
    coverImage: '/dossier_proyectos/llucmajor/llucmajor_01.jpg',
    description: {
      es: 'Dos viviendas adosadas y simétricas. Geometría del cubo como elemento generador con volúmenes secundarios de porches y terrazas. Planta baja con salón-comedor-cocina abierto al porche, piscina y solárium. Planta primera con dos dormitorios dobles y un dormitorio master. Jardín como extensión natural, piscina de líneas rectas con pavimento arena, vegetación tropical. Arquitectura mediterránea contemporánea con detalles en piedra.',
      en: 'Two symmetrical semi-detached houses. Cube geometry as the generating element with secondary volumes of porches and terraces. Ground floor with open-plan living-dining-kitchen to the porch, pool and solarium. First floor with two double bedrooms and a master bedroom. Garden as a natural extension, straight-line pool with sand-coloured paving, tropical vegetation. Contemporary Mediterranean architecture with stone details.'
    },
    images: [
      { src: '/dossier_proyectos/llucmajor/llucmajor_01.jpg', alt: 'Llucmajor — vivienda con jardín de lavanda' },
      { src: '/dossier_proyectos/llucmajor/llucmajor_04.jpg', alt: 'Llucmajor — salón con vigas de madera' },
    ],
    featured: true,
  },
  {
    slug: 'calvia-vila',
    number: '08',
    title: { es: 'Reforma integral unifamiliar entre medianeras', en: 'Full renovation of terraced house' },
    subtitle: { es: 'Calvià Vila', en: 'Calvià Vila' },
    location: { es: 'Calvià Vila, Mallorca', en: 'Calvià Vila, Mallorca' },
    status: { es: 'Licencia en tramitación', en: 'Permit in process' },
    category: { es: 'Reforma', en: 'Renovation' },
    categorySlug: 'reformas',
    coverImage: '/dossier_proyectos/calvia_vila/calvia_vila_04.jpg',
    description: {
      es: 'Reforma integral de vivienda unifamiliar entre medianeras en Calvià Vila. Recuperación de la fachada de piedra existente en diálogo con un volumen contemporáneo, patio-piscina con cipreses y vegetación mediterránea. Proyecto con licencia en tramitación.',
      en: 'Full renovation of a terraced house in Calvià Vila. Recovery of the existing stone facade in dialogue with a contemporary volume, pool courtyard with cypresses and Mediterranean planting. Project with permit in process.'
    },
    images: [
      { src: '/dossier_proyectos/calvia_vila/calvia_vila_04.jpg', alt: 'Calvià Vila — patio con piscina, cipreses y fachada de piedra' },
    ],
    featured: true,
  },
  {
    slug: 'can-picafort',
    number: '09',
    title: { es: 'Promoción de 3 viviendas adosadas con piscina', en: 'Development of 3 townhouses with pool' },
    subtitle: { es: 'Can Picafort', en: 'Can Picafort' },
    location: { es: 'Can Picafort, Mallorca', en: 'Can Picafort, Mallorca' },
    year: '2023',
    status: { es: 'Entregada', en: 'Completed' },
    category: { es: 'Obra nueva', en: 'New construction' },
    categorySlug: 'obra-nueva',
    coverImage: '/dossier_proyectos/can_picafort/can_picafort_00.jpg',
    images: Array.from({ length: 6 }, (_, i) => ({ src: `/dossier_proyectos/can_picafort/can_picafort_${String(i).padStart(2, '0')}.jpg`, alt: `Can Picafort ${i + 1}` })),
    featured: false,
  },
  {
    slug: 'son-puigdorfila',
    number: '10',
    title: { es: 'Vivienda unifamiliar aislada con piscina', en: 'Detached house with pool' },
    subtitle: { es: 'Son Rapinya, Palma', en: 'Son Rapinya, Palma' },
    location: { es: 'Son Rapinya, Palma de Mallorca', en: 'Son Rapinya, Palma de Mallorca' },
    year: '2022',
    status: { es: 'Entregada', en: 'Completed' },
    category: { es: 'Obra nueva', en: 'New construction' },
    categorySlug: 'obra-nueva',
    coverImage: '/dossier_proyectos/son_puigdorfila/son_puigdorfila_00.jpg',
    description: {
      es: 'Vivienda unifamiliar aislada con piscina. Vivienda prefabricada.',
      en: 'Detached house with pool. Prefabricated construction.'
    },
    images: Array.from({ length: 4 }, (_, i) => ({ src: `/dossier_proyectos/son_puigdorfila/son_puigdorfila_${String(i).padStart(2, '0')}.jpg`, alt: `Son Puigdorfila ${i + 1}` })),
    featured: false,
  },
  {
    slug: 'manacor',
    number: '11',
    title: { es: 'Reforma integral + interiorismo', en: 'Full renovation + interior design' },
    subtitle: { es: 'Manacor', en: 'Manacor' },
    location: { es: 'Manacor, Mallorca', en: 'Manacor, Mallorca' },
    year: '2020',
    status: { es: 'Entregada', en: 'Completed' },
    category: { es: 'Reforma', en: 'Renovation' },
    categorySlug: 'reformas',
    coverImage: '/dossier_proyectos/manacor/manacor_00.jpg',
    description: {
      es: 'Reforma integral de vivienda unifamiliar entre medianeras con interiorismo completo.',
      en: 'Full renovation of a terraced house with complete interior design.'
    },
    images: Array.from({ length: 3 }, (_, i) => ({ src: `/dossier_proyectos/manacor/manacor_${String(i).padStart(2, '0')}.jpg`, alt: `Manacor ${i + 1}` })),
    featured: false,
  },
  {
    slug: 'casco-pau',
    number: '12',
    title: { es: 'Reforma integral en casco antiguo', en: 'Full renovation in the old town' },
    subtitle: { es: 'Palma', en: 'Palma' },
    location: { es: 'Casco antiguo, Palma de Mallorca', en: 'Old town, Palma de Mallorca' },
    year: '2018',
    status: { es: 'Entregada', en: 'Completed' },
    category: { es: 'Reforma', en: 'Renovation' },
    categorySlug: 'reformas',
    coverImage: '/dossier_proyectos/casco_pau/casco_pau_00.jpg',
    images: Array.from({ length: 4 }, (_, i) => ({ src: `/dossier_proyectos/casco_pau/casco_pau_${String(i).padStart(2, '0')}.jpg`, alt: `Casco Pau ${i + 1}` })),
    featured: false,
  },
  {
    slug: 'c-parc',
    number: '13',
    title: { es: 'Reforma integral llave en mano', en: 'Turnkey full renovation' },
    subtitle: { es: 'Palma', en: 'Palma' },
    location: { es: 'Palma de Mallorca', en: 'Palma de Mallorca' },
    year: '2020',
    status: { es: 'Entregada', en: 'Completed' },
    category: { es: 'Reforma', en: 'Renovation' },
    categorySlug: 'reformas',
    coverImage: '/dossier_proyectos/c_parc/c_parc_00.jpg',
    images: Array.from({ length: 2 }, (_, i) => ({ src: `/dossier_proyectos/c_parc/c_parc_${String(i).padStart(2, '0')}.jpg`, alt: `C/ Parc ${i + 1}` })),
    featured: false,
  },
  {
    slug: 'son-ferrer-2018',
    number: '14',
    title: { es: 'Vivienda unifamiliar aislada', en: 'Detached house' },
    subtitle: { es: 'Son Ferrer 2018', en: 'Son Ferrer 2018' },
    location: { es: 'Son Ferrer, Calvià, Mallorca', en: 'Son Ferrer, Calvià, Mallorca' },
    year: '2018',
    status: { es: 'Entregada', en: 'Completed' },
    category: { es: 'Obra nueva', en: 'New construction' },
    categorySlug: 'obra-nueva',
    coverImage: '/dossier_proyectos/son_ferrer_2018/son_ferrer_2018_00.jpg',
    images: Array.from({ length: 3 }, (_, i) => ({ src: `/dossier_proyectos/son_ferrer_2018/son_ferrer_2018_${String(i).padStart(2, '0')}.jpg`, alt: `Son Ferrer 2018 ${i + 1}` })),
    featured: false,
  },
  {
    slug: 'son-ferrer-2019',
    number: '15',
    title: { es: 'Vivienda unifamiliar aislada', en: 'Detached house' },
    subtitle: { es: 'Son Ferrer 2019', en: 'Son Ferrer 2019' },
    location: { es: 'Son Ferrer, Calvià, Mallorca', en: 'Son Ferrer, Calvià, Mallorca' },
    year: '2019',
    status: { es: 'Entregada', en: 'Completed' },
    category: { es: 'Obra nueva', en: 'New construction' },
    categorySlug: 'obra-nueva',
    coverImage: '/dossier_proyectos/son_ferrer_2019/son_ferrer_2019_01.jpg',
    images: Array.from({ length: 3 }, (_, i) => ({ src: `/dossier_proyectos/son_ferrer_2019/son_ferrer_2019_${String(i + 1).padStart(2, '0')}.jpg`, alt: `Son Ferrer 2019 ${i + 1}` })),
    featured: false,
  },
  {
    slug: 'alfons-magnanim',
    number: '16',
    title: { es: 'Reforma integral en bloque', en: 'Full renovation in apartment block' },
    subtitle: { es: 'Palma', en: 'Palma' },
    location: { es: 'Palma de Mallorca', en: 'Palma de Mallorca' },
    year: '2019',
    status: { es: 'Entregada', en: 'Completed' },
    category: { es: 'Reforma', en: 'Renovation' },
    categorySlug: 'reformas',
    coverImage: '/dossier_proyectos/alfons_magnanim/alfons_magnanim_00.jpg',
    images: Array.from({ length: 3 }, (_, i) => ({ src: `/dossier_proyectos/alfons_magnanim/alfons_magnanim_${String(i).padStart(2, '0')}.jpg`, alt: `Alfons el Magnànim ${i + 1}` })),
    featured: false,
  },
  {
    slug: 'montuiri-aperos',
    number: '17',
    title: { es: 'Legalización y reforma de casa de aperos', en: 'Legalisation and renovation of a rural outbuilding' },
    subtitle: { es: 'Montuïri', en: 'Montuïri' },
    location: { es: 'Montuïri, Mallorca', en: 'Montuïri, Mallorca' },
    year: '2017',
    status: { es: 'Entregada', en: 'Completed' },
    category: { es: 'Reforma', en: 'Renovation' },
    categorySlug: 'reformas',
    coverImage: '/dossier_proyectos/montuiri_aperos/montuiri_aperos_00.jpg',
    images: Array.from({ length: 3 }, (_, i) => ({ src: `/dossier_proyectos/montuiri_aperos/montuiri_aperos_${String(i).padStart(2, '0')}.jpg`, alt: `Montuïri aperos ${i + 1}` })),
    featured: false,
  },
  {
    slug: 'son-oliver',
    number: '18',
    title: { es: 'Vivienda unifamiliar aislada', en: 'Detached house' },
    subtitle: { es: 'Son Oliver, Palma', en: 'Son Oliver, Palma' },
    location: { es: 'Son Oliver, Palma de Mallorca', en: 'Son Oliver, Palma de Mallorca' },
    year: '2022',
    status: { es: 'Entregada', en: 'Completed' },
    category: { es: 'Obra nueva', en: 'New construction' },
    categorySlug: 'obra-nueva',
    coverImage: '/dossier_proyectos/son_oliver/son_oliver_02.jpg',
    images: [
      { src: '/dossier_proyectos/son_oliver/son_oliver_02.jpg', alt: 'Son Oliver — salón con vigas de madera y chimenea' },
    ],
    featured: false,
  },
  {
    slug: 'son-rapinya-florida',
    number: '19',
    title: { es: 'Promoción de 2 viviendas adosadas con piscina', en: 'Development of 2 semi-detached houses with pool' },
    subtitle: { es: 'Son Rapinya, Palma', en: 'Son Rapinya, Palma' },
    location: { es: 'Son Rapinya, Palma de Mallorca', en: 'Son Rapinya, Palma de Mallorca' },
    status: { es: 'Licencias concedidas', en: 'Permits granted' },
    category: { es: 'Obra nueva', en: 'New construction' },
    categorySlug: 'obra-nueva',
    coverImage: '/dossier_proyectos/son_rapinya_florida/son_rapinya_florida_00.jpg',
    images: Array.from({ length: 2 }, (_, i) => ({ src: `/dossier_proyectos/son_rapinya_florida/son_rapinya_florida_${String(i).padStart(2, '0')}.jpg`, alt: `Son Rapinya Florida ${i + 1}` })),
    featured: false,
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects?.find?.((p: Project) => p?.slug === slug);
}

export function getFeaturedProjects(): Project[] {
  return projects?.filter?.((p: Project) => p?.featured) ?? [];
}

export function getNextProject(currentSlug: string): Project | undefined {
  const idx = projects?.findIndex?.((p: Project) => p?.slug === currentSlug);
  if (idx === -1 || idx === undefined) return projects?.[0];
  return projects?.[(idx + 1) % (projects?.length ?? 1)];
}
