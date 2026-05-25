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

export const CURRICULUM_6_GRADE: CurriculumUnit[] = [
  {
    number: 1,
    name: "Operaciones con fracciones",
    lessons: [
      {
        number: 1,
        name: "Multiplicación de fracción y número mixto por natural",
        topics: [
          { name: "Multiplicación de fracción por número natural" },
          { name: "Multiplicación de una fracción por un número natural aplicando el algoritmo" },
          { name: "Multiplicación de fracción por número natural usando gráficas" },
          { name: "Multiplicación de número mixto por número natural" }
        ]
      },
      {
        number: 2,
        name: "División de fracción y número mixto entre natural",
        topics: [
          { name: "Multiplicación de una fracción por un número natural simplificando el proceso" },
          { name: "División de fracciones entre números naturales" },
          { name: "División de fracción entre número natural aplicando el algoritmo" },
          { name: "División de número mixto entre número natural" }
        ]
      },
      {
        number: 3,
        name: "División de fracción entre número natural con simplificación",
        topics: [
          { name: "División de fracción entre número natural simplificando el proceso" },
          { name: "Multiplicación de fracciones por fracciones" },
          { name: "Multiplicación de fracciones aplicando el algoritmo y simplificando" },
          { name: "Multiplicación de números mixtos" }
        ]
      },
      {
        number: 4,
        name: "Propiedades y relaciones de multiplicación de fracciones",
        topics: [
          { name: "Propiedades del producto de las fracciones" },
          { name: "Propiedad distributiva del producto sobre la suma y la resta" },
          { name: "Relación del producto respecto al multiplicador" },
          { name: "Recíproco de un número" }
        ]
      }
    ]
  },
  {
    number: 2,
    name: "Cantidades variables y números romanos",
    lessons: [
      {
        number: 5,
        name: "Relación entre dos cantidades y variables",
        topics: [
          { name: "Cantidades variables" },
          { name: "Cantidades variables relacionadas con la resta" },
          { name: "Representación simbólica de la relación entre dos cantidades" }
        ]
      },
      {
        number: 6,
        name: "Expresiones con letras y números romanos",
        topics: [
          { name: "Representación simbólica de la relación entre dos cantidades utilizando letras" },
          { name: "Sistema de numeración romana" },
          { name: "Reglas de escritura de la numeración romana" }
        ]
      }
    ]
  },
  {
    number: 3,
    name: "División de fracciones y operaciones combinadas",
    lessons: [
      {
        number: 7,
        name: "División de fracción entre fracción de base",
        topics: [
          { name: "División de fracciones entre fracciones" },
          { name: "División de un número natural entre una fracción" },
          { name: "División de fracción entre fracción unitaria" }
        ]
      },
      {
        number: 8,
        name: "Algoritmo y simplificación de división",
        topics: [
          { name: "División de fracciones aplicado al algoritmo" },
          { name: "División de fracción entre fracción unitaria" },
          { name: "Simplificación y división de fracciones" }
        ]
      },
      {
        number: 9,
        name: "División de números mixtos y relaciones",
        topics: [
          { name: "División de números mixtos" },
          { name: "Relación entre el divisor y el cociente" },
          { name: "Suma o resta de fracciones y números decimales" },
          { name: "Suma o resta de fracción y número decimal periódico infinito" }
        ]
      },
      {
        number: 10,
        name: "Operaciones combinadas complejos",
        topics: [
          { name: "Operaciones combinadas" },
          { name: "Operaciones combinadas de multiplicación y división de fracciones" },
          { name: "Operaciones combinadas usando paréntesis" }
        ]
      }
    ]
  },
  {
    number: 11,
    name: "Razones y porcentajes",
    lessons: [
      {
        number: 11,
        name: "Razones fundamentales",
        topics: [
          { name: "Razón" },
          { name: "Cantidad a comparar" },
          { name: "Cantidad base" }
        ]
      },
      {
        number: 12,
        name: "Porcentajes y equivalencias",
        topics: [
          { name: "Simplificación de razones" },
          { name: "Porcentajes" },
          { name: "Del porcentaje a la razón y viceversa" },
          { name: "Porcentajes mayores que 100%" }
        ]
      },
      {
        number: 13,
        name: "Análisis y variaciones de escala",
        topics: [
          { name: "Cantidad a comparar" },
          { name: "Aumento y disminución en porcentaje" },
          { name: "Cantidades correspondientes a porcentajes mayores que 100%" }
        ]
      },
      {
        number: 14,
        name: "Casos prácticos de descuento y cantidades base",
        topics: [
          { name: "El descuento en el precio de un artículo" },
          { name: "Cantidad base de un porcentaje" },
          { name: "Cantidad base de un porcentaje menor al 100%" }
        ]
      }
    ]
  },
  {
    number: 5,
    name: "Proporcionalidad",
    lessons: [
      {
        number: 15,
        name: "Proporciones y relaciones equivalentes",
        topics: [
          { name: "Variaciones proporcionales" },
          { name: "Cálculo de razones equivalentes" },
          { name: "Razones con fracciones y decimales" },
          { name: "Aplicación de las proporciones" }
        ]
      },
      {
        number: 16,
        name: "Cálculos y proporcionalidad directa",
        topics: [
          { name: "Cálculo de un dato faltante en una proporción" },
          { name: "Problemas de proporcionalidad" },
          { name: "Reparto proporcional" },
          { name: "Relación de proporcionalidad directa" }
        ]
      },
      {
        number: 17,
        name: "Constancia en proporcionalidad directa",
        topics: [
          { name: "Propiedad del cociente constante" },
          { name: "Cantidades directamente proporcionales" },
          { name: "Representación de la relación de proporcionalidad directa" },
          { name: "Resolución de problemas de proporcionalidad directa" }
        ]
      },
      {
        number: 18,
        name: "Proporcionalidad inversa",
        topics: [
          { name: "Relación de proporcionalidad inversa" },
          { name: "Propiedad del producto constante" },
          { name: "Expresión simbólica de la proporcionalidad inversa" },
          { name: "Aplicaciones de la proporcionalidad inversa" },
          { name: "Diferencia entre proporcionalidad directa e inversa" }
        ]
      }
    ]
  },
  {
    number: 6,
    name: "Área del círculo y longitud de la circunferencia",
    lessons: [
      {
        number: 19,
        name: "Longitud de circunferencia y diámetro",
        topics: [
          { name: "Longitud de la circunferencia" },
          { name: "Perímetro del círculo" },
          { name: "Relación entre la longitud de la circunferencia y su diámetro" },
          { name: "Área de un círculo" }
        ]
      },
      {
        number: 20,
        name: "Áreas circulares compuestas",
        topics: [
          { name: "Aproximación al área de un círculo" },
          { name: "Fórmula del área de un círculo" },
          { name: "Área de regiones circulares" },
          { name: "Área de regiones formadas con círculos y cuadrados" }
        ]
      }
    ]
  },
  {
    number: 7,
    name: "Análisis de datos",
    lessons: [
      {
        number: 21,
        name: "Tendencia Central",
        topics: [
          { name: "Moda" },
          { name: "Mediana" },
          { name: "La media aritmética" }
        ]
      },
      {
        number: 22,
        name: "Medias y agrupaciones complejas",
        topics: [
          { name: "Media aritmética para datos simples" },
          { name: "Suma total conociendo la media" },
          { name: "Cálculo de la media cuando algún valor es cero" },
          { name: "Aplicaciones de la media aritmética" }
        ]
      }
    ]
  },
  {
    number: 8,
    name: "Volumen de cubos y prismas rectangulares",
    lessons: [
      {
        number: 23,
        name: "Volúmenes y capacidad de figuras",
        topics: [
          { name: "Volumen" },
          { name: "Volúmenes de cubos y prismas rectangulares" },
          { name: "Cálculo de volúmenes de cubos y prismas" },
          { name: "Volumen de cuerpos geométricos compuestos" }
        ]
      },
      {
        number: 24,
        name: "Unidades cúbicas complejas",
        topics: [
          { name: "El metro cúbico" },
          { name: "Relación entre volumen y capacidad" },
          { name: "Equivalencias entre metros cúbicos y litros" }
        ]
      }
    ]
  },
  {
    number: 9,
    name: "Conversiones",
    lessons: [
      {
        number: 25,
        name: "Conversiones tradicionales y métricas",
        topics: [
          { name: "Conversiones entre varas y metros" },
          { name: "Conversiones entre varas cuadradas y metros cuadrados" },
          { name: "Aplicación de las conversiones" }
        ]
      }
    ]
  },
  {
    number: 10,
    name: "Traslaciones, simetrías y rotaciones",
    lessons: [
      {
        number: 26,
        name: "Traslaciones y simetrías",
        topics: [
          { name: "Traslaciones" },
          { name: "Simetría respecto a una recta" },
          { name: "Vértices, lados y ángulos correspondientes de una figura simétrica" }
        ]
      },
      {
        number: 27,
        name: "Simetría interna y rotación",
        topics: [
          { name: "Relación del eje de simetría y el segmento que une dos puntos correspondientes" },
          { name: "Construcción de figuras con simetría interna" },
          { name: "Rotaciones" }
        ]
      },
      {
        number: 28,
        name: "Simetría puntual y elementos complejos",
        topics: [
          { name: "Simetría con respecto a un punto" },
          { name: "La simetría puntual y sus elementos" },
          { name: "Relación del segmento que une dos puntos correspondientes y el centro de simetría" }
        ]
      },
      {
        number: 29,
        name: "Simetría en polígonos regulares",
        topics: [
          { name: "Construcción de figuras con simetría puntual" },
          { name: "Simetría de figuras planas" },
          { name: "Tipos de simetría de un polígono regular" }
        ]
      }
    ]
  },
  {
    number: 11,
    name: "Formas de ordenar datos",
    lessons: [
      {
        number: 30,
        name: "Permutaciones, combinaciones y probabilidad",
        topics: [
          { name: "Formas de ordenar objetos" },
          { name: "Formas de combinar objetos" },
          { name: "Probabilidad" }
        ]
      }
    ]
  }
];
