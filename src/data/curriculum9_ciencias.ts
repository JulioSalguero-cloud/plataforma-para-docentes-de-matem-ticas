export interface LessonTopic {
  name: string;
}

export interface Lesson {
  number: number;
  name: string;
  topics: LessonTopic[];
}

export interface CurriculumUnit {
  number: number;
  name: string;
  lessons: Lesson[];
}

export const CURRICULUM_9_CIENCIAS: CurriculumUnit[] = [
  {
    number: 1,
    name: "Mecánica de fluidos",
    lessons: [
      {
        number: 1,
        name: "Propiedades de un fluido y empuje",
        topics: [
          { name: "Proyecto del trimestre 1: Estar a la moda ya no está de moda" },
          { name: "Propiedades de un fluido y empuje" },
          { name: "Peso aparente en objetos sumergidos" },
          { name: "Resultados experimentales y errores de medición" }
        ]
      },
      {
        number: 2,
        name: "Principio de Pascal y prensas hidráulicas",
        topics: [
          { name: "Principio de Pascal" },
          { name: "Efecto multiplicador en prensas hidráulicas" },
          { name: "Problemas hidrostáticos" },
          { name: "Relación presión y rapidez en fluidos ideales" }
        ]
      },
      {
        number: 3,
        name: "Teoremas de hidrodinámica",
        topics: [
          { name: "Ley de Bernoulli" },
          { name: "Teorema de Torricelli" },
          { name: "Rapidez de salida y caudal de fluidos" }
        ]
      },
      {
        number: 4,
        name: "Viscosidad y número de Reynolds",
        topics: [
          { name: "Medición de viscosidad en fluidos" },
          { name: "Número de Reynolds" },
          { name: "Resolución teórica en hidrodinámica" },
          { name: "Refuerzo académico de la unidad 1" }
        ]
      }
    ]
  },
  {
    number: 2,
    name: "Calor y temperatura",
    lessons: [
      {
        number: 5,
        name: "Cambios de fase y calor específico",
        topics: [
          { name: "Cambios de fase en sustancias puras" },
          { name: "Calor de combustión o calor específico" },
          { name: "Cálculo de calor latente" },
          { name: "Experimentos en gases ideales" }
        ]
      },
      {
        number: 6,
        name: "Termodinámica y equilibrio térmico",
        topics: [
          { name: "Problemas termodinámicos" },
          { name: "Equilibrio térmico" },
          { name: "Dispositivo transformador de calor" }
        ]
      },
      {
        number: 7,
        name: "Leyes térmicas y ciclo de Carnot",
        topics: [
          { name: "Aplicación de la primera ley de la termodinámica" },
          { name: "Máquinas térmicas y segunda ley de la termodinámica" },
          { name: "Eficiencia en reversión parcial: ciclo de Carnot" },
          { name: "Comparación de eficiencias en motores" },
          { name: "Refuerzo académico de la unidad 2" },
          { name: "Proyecto del trimestre 1: ¿Qué propusiste?" }
        ]
      }
    ]
  },
  {
    number: 3,
    name: "Equilibrio químico",
    lessons: [
      {
        number: 8,
        name: "Cinética y velocidad de reacción",
        topics: [
          { name: "Proyecto del trimestre 2: Apoyamos para superar las adicciones" },
          { name: "Cinética de reacción" },
          { name: "Factores que afectan la velocidad de reacción" },
          { name: "Tipo y constante de equilibrio químico" },
          { name: "Factores que afectan el equilibrio químico" }
        ]
      },
      {
        number: 9,
        name: "Ley de Le Châtelier",
        topics: [
          { name: "Principio de Le Châtelier" },
          { name: "Representación de la constante de equilibrio" },
          { name: "Determinación de la constante de equilibrio" }
        ]
      },
      {
        number: 10,
        name: "Ácidos, bases y escala de pH",
        topics: [
          { name: "Características de sustancias ácidas y básicas" },
          { name: "Teorías de Arrhenius, Brønsted-Lowry y Lewis" },
          { name: "Extracción de indicadores naturales" },
          { name: "Cálculo del valor de pH" }
        ]
      },
      {
        number: 11,
        name: "Soluciones y constantes de ionización",
        topics: [
          { name: "Clasificación de soluciones" },
          { name: "Reconocimiento de ácidos y bases fuertes/débiles" },
          { name: "Constantes de ionización" }
        ]
      },
      {
        number: 12,
        name: "Soluciones buffer o amortiguadoras",
        topics: [
          { name: "Cálculo de constante de ionización básica" },
          { name: "Funciones de soluciones buffer" },
          { name: "Efecto amortiguador de pH" }
        ]
      },
      {
        number: 13,
        name: "Equilibrio ácido-base y titulaciones",
        topics: [
          { name: "Aplicaciones de soluciones buffer" },
          { name: "Equilibrio ácido-base" },
          { name: "Punto de equivalencia en titulación" },
          { name: "Medidas para el manejo de ácidos y bases" },
          { name: "Refuerzo académico de la unidad 3" }
        ]
      }
    ]
  },
  {
    number: 4,
    name: "Oceanografía",
    lessons: [
      {
        number: 14,
        name: "Océanos y zonificación marina",
        topics: [
          { name: "Importancia de mares y océanos" },
          { name: "Características de los océanos" },
          { name: "Zonificación del ambiente marino" }
        ]
      },
      {
        number: 15,
        name: "Energía solar y corrientes oceánicas",
        topics: [
          { name: "Efectos del viento y calor en el agua" },
          { name: "Influencia de energía solar y viento en corrientes oceánicas" },
          { name: "Magnitudes en corrientes oceánicas profundas" },
          { name: "Configuración de corrientes oceánicas superficiales" }
        ]
      },
      {
        number: 16,
        name: "Olas, variaciones climáticas y mareas",
        topics: [
          { name: "Relación entre corrientes oceánicas y variaciones climáticas" },
          { name: "Fenómeno de oleaje" },
          { name: "Procesos de generación y propagación de olas" },
          { name: "Fenómeno de las mareas" }
        ]
      },
      {
        number: 17,
        name: "Dinámica costera y sedimentación",
        topics: [
          { name: "Sedimentación marina" },
          { name: "Procesos en la dinámica costera" },
          { name: "Ecosistemas marino-costeros en El Salvador" }
        ]
      },
      {
        number: 18,
        name: "Efectos ambientales y estratificación",
        topics: [
          { name: "Estratificación vertical del ambiente marino" },
          { name: "Ecosistemas marinos en El Salvador" },
          { name: "Causas de la problemática ambiental oceánica" },
          { name: "Efectos del aumento de CO₂ en el ambiente marino" },
          { name: "Refuerzo académico de la unidad 4" },
          { name: "Proyecto del trimestre 2: ¿Qué propusiste?" }
        ]
      }
    ]
  },
  {
    number: 5,
    name: "Geología de El Salvador",
    lessons: [
      {
        number: 19,
        name: "Clasificación de rocas y relieve",
        topics: [
          { name: "Proyecto del trimestre 3: Alimento para todos" },
          { name: "Clasificación de rocas" },
          { name: "Geografía de rocas salvadoreñas" },
          { name: "Relieve de El Salvador" }
        ]
      },
      {
        number: 20,
        name: "Estructuras y fenómenos volcánicos",
        topics: [
          { name: "Estructuras volcánicas" },
          { name: "Fenómeno volcánico en El Salvador" },
          { name: "Vulcanismo en otros planetas" }
        ]
      },
      {
        number: 21,
        name: "Historia de sismos y peligros volcánicos",
        topics: [
          { name: "Historia de erupciones" },
          { name: "Mapas de peligros volcánicos" },
          { name: "Sismos salvadoreños" }
        ]
      },
      {
        number: 22,
        name: "Ondas sísmicas y alerta temprana",
        topics: [
          { name: "Ondas sismicas y simuladores" },
          { name: "Zonas sísmicas en El Salvador" },
          { name: "Sistemas de alerta temprana" },
          { name: "Refuerzo académico de la unidad 5" }
        ]
      }
    ]
  },
  {
    number: 6,
    name: "Electricidad",
    lessons: [
      {
        number: 23,
        name: "Fuerza eléctrica y campo experimental",
        topics: [
          { name: "Carga eléctrica experimental" },
          { name: "Experimento campo y fuerza eléctrica" },
          { name: "Cálculo de fuerza eléctrica" }
        ]
      },
      {
        number: 24,
        name: "Placas madre y circuitos",
        topics: [
          { name: "Componentes de una placa madre" },
          { name: "Construcción de circuitos" },
          { name: "Funcionamiento de componentes" }
        ]
      },
      {
        number: 25,
        name: "Instalación del hogar y rectificación",
        topics: [
          { name: "Configuración eléctrica del hogar" },
          { name: "Funcionamiento de electrodomésticos" },
          { name: "Utilidad del rectificador de onda" }
        ]
      },
      {
        number: 26,
        name: "Circuitos integrados y tablas de verdad",
        topics: [
          { name: "Características de circuitos integrados" },
          { name: "Construcción de circuitos con integrados" },
          { name: "Tabla de verdad con condicionales" }
        ]
      },
      {
        number: 27,
        name: "Compuertas lógicas y diagramas de flujo",
        topics: [
          { name: "Construcción de circuitos con compuertas lógicas" },
          { name: "Programación de condicionales en hojas de cálculo" },
          { name: "Relación lógica entre circuitos y ciencias naturales" },
          { name: "Diagrama de flujo con condicionantes lógicas" },
          { name: "Refuerzo académico de la unidad 6" }
        ]
      }
    ]
  },
  {
    number: 7,
    name: "Magnetismo aplicado",
    lessons: [
      {
        number: 28,
        name: "Campo magnético terrestre y espacial",
        topics: [
          { name: "Campo magnético en la Tierra" },
          { name: "Campo magnético en la exploración espacial" }
        ]
      },
      {
        number: 29,
        name: "Efectos magnéticos en medicina y motores",
        topics: [
          { name: "Aplicaciones magnéticas en medicina" },
          { name: "Fenómenos magnéticos en el cuerpo humano" },
          { name: "Motor de corriente directa" }
        ]
      },
      {
        number: 30,
        name: "Motores eléctricos y ensamble",
        topics: [
          { name: "Motor de corriente eléctrica" },
          { name: "Motores eléctricos y de combustión interna" },
          { name: "Ensamble de un motor eléctrico" },
          { name: "Refuerzo académico de la unidad 7" },
          { name: "Proyecto del trimestre 3: ¿Qué propusiste?" }
        ]
      }
    ]
  }
];
