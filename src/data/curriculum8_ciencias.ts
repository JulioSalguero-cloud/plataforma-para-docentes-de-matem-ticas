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

export const CURRICULUM_8_CIENCIAS: CurriculumUnit[] = [
  {
    number: 1,
    name: "Mecánica",
    lessons: [
      {
        number: 1,
        name: "Construcción y calibración de un instrumento de medición",
        topics: [
          { name: "Proyecto del trimestre 1: Ahorremos energía" },
          { name: "Construcción y calibración de un instrumento de medición" },
          { name: "Técnicas de medición y sus aplicaciones" },
          { name: "Análisis gráfico y proporcionalidad directa e indirecta" },
          { name: "Vectores y sus componentes rectangulares" }
        ]
      },
      {
        number: 2,
        name: "Suma y resta de vectores",
        topics: [
          { name: "Suma y resta de vectores" },
          { name: "Diagrama de cuerpo libre" },
          { name: "Leyes del movimiento de Newton" },
          { name: "Movimiento rectilíneo y representación gráfica" }
        ]
      },
      {
        number: 3,
        name: "Movimientos complejos y torque",
        topics: [
          { name: "Movimiento parabólico" },
          { name: "Torque y equilibrio rotacional" },
          { name: "Movimiento circular uniforme" }
        ]
      },
      {
        number: 4,
        name: "Fuerzas y conservación de momento",
        topics: [
          { name: "Momento lineal y fuerza" },
          { name: "Teorema del impulso-momento lineal" },
          { name: "Principio de conservación del momento lineal" },
          { name: "Péndulo cónico y sus propiedades" },
          { name: "Refuerzo académico de la unidad 1" }
        ]
      }
    ]
  },
  {
    number: 2,
    name: "Energía",
    lessons: [
      {
        number: 5,
        name: "Trabajo y máquinas simples",
        topics: [
          { name: "Trabajo y máquinas simples" },
          { name: "Teorema del trabajo y energía cinética" },
          { name: "Trabajo positivo, negativo y nulo" }
        ]
      },
      {
        number: 6,
        name: "Trabajo de rotación e inercia",
        topics: [
          { name: "Trabajo de rotación" },
          { name: "Momentos de inercia en el movimiento rotacional" },
          { name: "Energías cinética y potencial en movimientos combinados" }
        ]
      },
      {
        number: 7,
        name: "Conservación de la energía mecánica",
        topics: [
          { name: "Ley de conservación de la energía mecánica" },
          { name: "Gráficas de energía cinética y potencial" },
          { name: "Transformación de energías en un cuerpo en movimiento" },
          { name: "Potencia mecánica" }
        ]
      },
      {
        number: 8,
        name: "Potencia mecánica y dinámica",
        topics: [
          { name: "Potencia mecánica y momento lineal" },
          { name: "Problemas de potencia mecánica" },
          { name: "Experimento de energías cinética y potencial" },
          { name: "Refuerzo académico de la unidad 2" },
          { name: "Proyecto del trimestre 1: ¿Qué propusiste?" }
        ]
      }
    ]
  },
  {
    number: 3,
    name: "Ondas mecánicas",
    lessons: [
      {
        number: 9,
        name: "Osciladores y péndulos",
        topics: [
          { name: "Proyecto del trimestre 2: Sin dinero no hay salud" },
          { name: "Péndulo simple" },
          { name: "Transformación de energía en el péndulo simple" },
          { name: "Movimiento del oscilador armónico simple" }
        ]
      },
      {
        number: 10,
        name: "Medición de péndulos",
        topics: [
          { name: "Medición del péndulo simple" },
          { name: "Cálculo de altura en el péndulo simple" },
          { name: "Experimento para medir altura con péndulo simple" }
        ]
      },
      {
        number: 11,
        name: "Ondas y frecuencias de cuerdas",
        topics: [
          { name: "Ondas en cuerdas" },
          { name: "Frecuencia y tono de ondas en cuerdas" },
          { name: "Problemas en ondas transversales" }
        ]
      },
      {
        number: 12,
        name: "Acústica y ondas longitudinales",
        topics: [
          { name: "Cualidades del sonido" },
          { name: "Ondas en columnas de aire" },
          { name: "Frecuencia y tono de ondas en tubos de aire" },
          { name: "Problemas en ondas longitudinales" },
          { name: "Refuerzo académico de la unidad 3" }
        ]
      }
    ]
  },
  {
    number: 4,
    name: "Estequiometría y dispersiones",
    lessons: [
      {
        number: 13,
        name: "Unidades físicas de concentración",
        topics: [
          { name: "Unidades físicas de concentración" },
          { name: "Cálculos de soluto o concentración de soluciones" },
          { name: "Aplicaciones prácticas de concentración" }
        ]
      },
      {
        number: 14,
        name: "Mol y estequiometría",
        topics: [
          { name: "Número de Avogadro" },
          { name: "Partículas y moles de una sustancia" },
          { name: "Masas atómicas y molares" },
          { name: "Cálculos estequiométricos" }
        ]
      },
      {
        number: 15,
        name: "Unidades químicas de concentración",
        topics: [
          { name: "Resultados estequiométricos" },
          { name: "Unidades químicas de concentración" },
          { name: "Cálculos de concentración química" },
          { name: "Aplicaciones industriales de unidades químicas" }
        ]
      },
      {
        number: 16,
        name: "Dispersiones y concentraciones traza",
        topics: [
          { name: "Concentraciones traza" },
          { name: "Dispersiones químicas" },
          { name: "Clasificación de dispersiones químicas" },
          { name: "Tipos y aplicaciones de dispersiones" }
        ]
      },
      {
        number: 17,
        name: "Soluciones y solubilidad",
        topics: [
          { name: "Clasificación de soluciones" },
          { name: "Factores que afectan la solubilidad" },
          { name: "Comportamiento de partículas" }
        ]
      },
      {
        number: 18,
        name: "Propiedades coligativas",
        topics: [
          { name: "Propiedades coligativas" },
          { name: "Experimento con propiedades coligativas" },
          { name: "Aplicaciones industriales de propiedades coligativas" },
          { name: "Refuerzo académico de la unidad 4" },
          { name: "Proyecto del trimestre 2: ¿Qué propusiste?" }
        ]
      }
    ]
  },
  {
    number: 5,
    name: "Minerales",
    lessons: [
      {
        number: 19,
        name: "Minerales en la vida cotidiana",
        topics: [
          { name: "Proyecto del trimestre 3: Ciudades del futuro" },
          { name: "Minerales en la vida cotidiana" },
          { name: "Propiedades físicas de los minerales" },
          { name: "Composición química de un mineral" }
        ]
      },
      {
        number: 20,
        name: "Formación de cristales y rocas",
        topics: [
          { name: "Formación y cristalización" },
          { name: "Hábito cristalino experimental" },
          { name: "Estructuras cristalinas minerales" },
          { name: "Minerales en tipos de rocas" }
        ]
      },
      {
        number: 21,
        name: "Mineralogía salvadoreña y cristalografía",
        topics: [
          { name: "Yacimientos minerales en El Salvador" },
          { name: "Impacto ambiental de la minería" },
          { name: "Uso de índices de Miller en cristalografía" },
          { name: "Refuerzo académico de la unidad 5" }
        ]
      }
    ]
  },
  {
    number: 6,
    name: "Anatomía y fisiología vegetal",
    lessons: [
      {
        number: 22,
        name: "Tejidos vegetales",
        topics: [
          { name: "Propiedades de tejidos vegetales" },
          { name: "Tejidos vegetales" },
          { name: "Adaptaciones celulares en tejidos" },
          { name: "Conducción y almacenamiento de sustancias en las plantas" }
        ]
      },
      {
        number: 23,
        name: "Histología y germinación",
        topics: [
          { name: "Experimento: Conducción y almacenamiento de sustancias en las plantas" },
          { name: "Catálogo histológico vegetal" },
          { name: "Variables en la germinación y el crecimiento" },
          { name: "Características de las regiones meristemáticas" }
        ]
      },
      {
        number: 24,
        name: "Transpiración y fotosíntesis",
        topics: [
          { name: "Maduración de frutos" },
          { name: "Funciones de las hojas" },
          { name: "Transpiración y fotosíntesis" }
        ]
      },
      {
        number: 25,
        name: "Fisiocientífica de hojas y fitohormonas",
        topics: [
          { name: "Explicación científica de funciones de las hojas" },
          { name: "Separación de pigmentos fotosintéticos" },
          { name: "Hormonas vegetales en el desarrollo" },
          { name: "Refuerzo académico de la unidad 6" }
        ]
      }
    ]
  },
  {
    number: 7,
    name: "Anatomía y fisiología animal",
    lessons: [
      {
        number: 26,
        name: "Histología animal y sistema locomotor",
        topics: [
          { name: "Tejidos animales fundamentales" },
          { name: "Modelado de tejidos animales" },
          { name: "Características científicas de tejidos animales" },
          { name: "Sistema musculoesquelético: estructuras principales" }
        ]
      },
      {
        number: 27,
        name: "Fisiopatología motora y de gases",
        topics: [
          { name: "Contración muscular y funciones" },
          { name: "Modelo funcional del sistema musculoesquelético" },
          { name: "Relación entre intercambio de gases y circulación" }
        ]
      },
      {
        number: 28,
        name: "Respiración y digestión animal",
        topics: [
          { name: "Respiración y circulación en vertebrados" },
          { name: "Modelo de estructura respiratoria" },
          { name: "Características de sistemas digestivos" }
        ]
      },
      {
        number: 29,
        name: "Simulación de procesos digestivos y excreción",
        topics: [
          { name: "Simulación digestiva: experimento práctico" },
          { name: "Ingestión y digestión en vertebrados" },
          { name: "Procesos generales de sistemas excretores" }
        ]
      },
      {
        number: 30,
        name: "Fisiología de excreción y riñones",
        topics: [
          { name: "Funciones principales de los riñones" },
          { name: "Mecanismos de excreción en animales" },
          { name: "Estructuras celulares en tejidos" },
          { name: "Estructuras anatómicas conservadas" },
          { name: "Refuerzo académico de la unidad 7" },
          { name: "Proyecto del trimestre 3: ¿Qué propusiste?" }
        ]
      }
    ]
  }
];
