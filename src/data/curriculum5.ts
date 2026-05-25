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

export const CURRICULUM_5_GRADE: CurriculumUnit[] = [
  {
    number: 1,
    name: "Divisibilidad, múltiplos y divisores",
    lessons: [
      {
        number: 1,
        name: "Múltiplos e impares",
        topics: [
          { name: "Números pares y números impares" },
          { name: "Criterios de divisibilidad: 2, 3, 5 y 10" },
          { name: "Múltiplos y divisores de un número" },
          { name: "Mínimo común múltiplo (mcm)" }
        ]
      },
      {
        number: 2,
        name: "Divisores comunes y sistemas de numeración",
        topics: [
          { name: "Máximo común divisor (MCD)" },
          { name: "Relación entre mcm y MCD" },
          { name: "Uso del calendario" },
          { name: "Sistema de numeración maya" }
        ]
      }
    ]
  },
  {
    number: 2,
    name: "Ángulos y polígonos",
    lessons: [
      {
        number: 3,
        name: "Polígonos y regularidad",
        topics: [
          { name: "Polígonos" },
          { name: "Polígonos regulares e irregulares" },
          { name: "Centro de polígonos regulares" }
        ]
      },
      {
        number: 4,
        name: "Construcción y perímetros",
        topics: [
          { name: "Construcción de polígonos regulares" },
          { name: "Perímetro" },
          { name: "Suma de los ángulos internos de un triángulo" }
        ]
      },
      {
        number: 5,
        name: "Suma de ángulos internos y relaciones",
        topics: [
          { name: "Suma de los ángulos internos de un cuadrilátero" },
          { name: "Suma de los ángulos internos de un polígono" },
          { name: "Ángulos suplementarios y ángulos opuestos por el vértice" }
        ]
      }
    ]
  },
  {
    number: 3,
    name: "Multiplicación y división de decimales por naturales",
    lessons: [
      {
        number: 6,
        name: "Multiplicación de decimales por una cifra",
        topics: [
          { name: "Decimal por número natural de una cifra" },
          { name: "Decimales por un número natural de una cifra en forma vertical" },
          { name: "Decimales por números naturales de una cifra con ceros en el producto" },
          { name: "Decimales hasta las décimas por naturales de más de una cifra" }
        ]
      },
      {
        number: 7,
        name: "Multiplicación por varias cifras",
        topics: [
          { name: "Decimales por naturales de 2 o 3 cifras con cero en el producto" },
          { name: "Multiplicación de decimales, hasta las centésimas, por números naturales de una cifra" },
          { name: "Decimales hasta las centésimas por naturales de dos o tres cifras" },
          { name: "Decimales hasta las centésimas por naturales cuando hay cero en el producto" }
        ]
      },
      {
        number: 8,
        name: "Bases de división de decimales",
        topics: [
          { name: "División de decimales, hasta las décimas, entre naturales de una cifra" },
          { name: "División de decimales entre números naturales" },
          { name: "Decimales, hasta las centésimas, entre naturales de dos cifras" },
          { name: "Decimales, hasta las centésimas, entre naturales de una cifra con cero en las décimas del cociente" }
        ]
      },
      {
        number: 9,
        name: "Divisiones con cocientes complejos",
        topics: [
          { name: "Decimales, hasta las centésimas, entre naturales de una cifra con cociente menor que 1" },
          { name: "Cociente y residuo de números decimales entre naturales de una cifra" },
          { name: "Naturales entre naturales con cociente decimal, hasta las centésimas" }
        ]
      },
      {
        number: 10,
        name: "Casos especiales de división",
        topics: [
          { name: "Decimales hasta las centésimas entre naturales de una cifra, agregando ceros en el dividendo" },
          { name: "Divisiones redondeando hasta las décimas o centésimas" },
          { name: "Número de veces que una cantidad contiene a otra" }
        ]
      }
    ]
  },
  {
    number: 4,
    name: "Gráfica de líneas",
    lessons: [
      {
        number: 11,
        name: "Construcción e interpretación",
        topics: [
          { name: "Gráfica de líneas" },
          { name: "Cambios en la gráfica de líneas" },
          { name: "Interpretación de gráficas de líneas dobles" }
        ]
      }
    ]
  },
  {
    number: 5,
    name: "Multiplicación y división de decimales por decimales",
    lessons: [
      {
        number: 12,
        name: "Multiplicación de decimales por decimales",
        topics: [
          { name: "Producto de un número natural por uno decimal" },
          { name: "Número decimal por número decimal" },
          { name: "Producto de decimales menores que 1" },
          { name: "Casos especiales del producto de números decimales" }
        ]
      },
      {
        number: 13,
        name: "Bases de la división de decimales",
        topics: [
          { name: "Cociente de un número natural entre uno decimal" },
          { name: "Cociente de un número natural entre uno decimal, de forma vertical" },
          { name: "Cociente de un número decimal entre uno decimal, de forma vertical" },
          { name: "División de decimales entre decimales" }
        ]
      },
      {
        number: 14,
        name: "Leyes y redondeos en divisiones decimales",
        topics: [
          { name: "Comparar el dividendo y el cociente según el valor del divisor" },
          { name: "Cociente vertical de un número natural o decimal entre un decimal menor que 1" },
          { name: "Cociente y residuo al dividir decimales entre decimales" },
          { name: "Redondeo en el cociente en la división de números decimales" }
        ]
      },
      {
        number: 15,
        name: "Comparaciones y escalas decimales",
        topics: [
          { name: "Cantidad a comparar" },
          { name: "Cantidad de veces que un decimal representa al compararlo con un decimal mayor que 1" },
          { name: "Cantidad base de números decimales" }
        ]
      },
      {
        number: 16,
        name: "Análisis final de operaciones decimales",
        topics: [
          { name: "Cantidad de veces menor que 1" },
          { name: "Propiedades del producto de números decimales" },
          { name: "Operaciones combinadas con decimales" }
        ]
      }
    ]
  },
  {
    number: 6,
    name: "Cantidad por unidad",
    lessons: [
      {
        number: 17,
        name: "Espacio y densidad",
        topics: [
          { name: "Espacio físico" },
          { name: "Densidad poblacional" },
          { name: "Cantidad por unidad" }
        ]
      },
      {
        number: 18,
        name: "Medición de rapidez",
        topics: [
          { name: "Rapidez" },
          { name: "Distancia recorrida" },
          { name: "Tiempo" }
        ]
      }
    ]
  },
  {
    number: 7,
    name: "Equivalencia de monedas y presupuestos",
    lessons: [
      {
        number: 19,
        name: "Monedas y presupuestos prácticos",
        topics: [
          { name: "Conversiones entre monedas centroamericanas" },
          { name: "Elaboración de presupuestos" },
          { name: "Analicemos presupuestos" }
        ]
      }
    ]
  },
  {
    number: 8,
    name: "Área de triángulos y cuadriláteros",
    lessons: [
      {
        number: 20,
        name: "Bases y paralelogramos",
        topics: [
          { name: "Bases y alturas de triángulos y cuadriláteros" },
          { name: "Área de paralelogramos" },
          { name: "Área de un paralelogramo dada una altura interior o exterior" }
        ]
      },
      {
        number: 21,
        name: "Área de triángulos y trapecios",
        topics: [
          { name: "Área de un paralelogramo dada una altura exterior" },
          { name: "Área de triángulos" },
          { name: "Área de triángulos usando la fórmula" },
          { name: "Área de trapecios" }
        ]
      },
      {
        number: 22,
        name: "Fórmulas de trapecios y rombos",
        topics: [
          { name: "Área de un trapecio utilizando la fórmula" },
          { name: "Área de rombos" },
          { name: "Cálculo del área de rombos" }
        ]
      }
    ]
  },
  {
    number: 9,
    name: "Unidades de medida en el sistema inglés",
    lessons: [
      {
        number: 23,
        name: "Longitudes y pesos comparativos",
        topics: [
          { name: "Pulgada, pie y yarda" },
          { name: "Conversiones entre pulgadas, pies, yardas y centímetros" },
          { name: "Pesos en gramos" },
          { name: "Conversiones de unidades de peso" }
        ]
      }
    ]
  },
  {
    number: 10,
    name: "Fracciones",
    lessons: [
      {
        number: 24,
        name: "Equivalencias y homogeneización",
        topics: [
          { name: "Trabajemos con fracciones equivalentes y MCD" },
          { name: "Homogeneización de fracciones" },
          { name: "Sumas y restas de fracciones homogéneas y de números mixtos" },
          { name: "Suma de fracciones con distintos denominadores" }
        ]
      },
      {
        number: 25,
        name: "Suma y resta de fracciones heterogéneas",
        topics: [
          { name: "Suma de números mixtos y de fracciones heterogéneas" },
          { name: "Adición de números mixtos y de fracciones llevando" },
          { name: "Resta de fracciones heterogéneas" },
          { name: "Resta con fracciones, números mixtos y números naturales" }
        ]
      },
      {
        number: 26,
        name: "Sustracción y conversiones de base",
        topics: [
          { name: "Sustracción de números mixtos prestando" },
          { name: "La división como fracción" },
          { name: "Números decimales como fracciones o números mixtos" },
          { name: "Expresión decimal de una fracción" }
        ]
      },
      {
        number: 27,
        name: "Cantidades de veces y combinadas",
        topics: [
          { name: "Cantidad de veces fraccionaria" },
          { name: "Sumas y restas de números mixtos y fracciones" },
          { name: "Operaciones combinadas" }
        ]
      }
    ]
  },
  {
    number: 11,
    name: "Clasificación y construcción de prismas",
    lessons: [
      {
        number: 28,
        name: "Cuerpos y alineación espacial",
        topics: [
          { name: "Características de prismas" },
          { name: "Paralelismo y perpendicularidad en prismas" },
          { name: "Representación de prismas" }
        ]
      },
      {
        number: 29,
        name: "Despliegue de patrones geométricos",
        topics: [
          { name: "Patrones de prismas rectangulares" },
          { name: "Patrones: cubo y prisma triangular" },
          { name: "Posición de las caras de un cubo" }
        ]
      }
    ]
  },
  {
    number: 12,
    name: "Cantidad desconocida",
    lessons: [
      {
        number: 30,
        name: "Ecuaciones y operaciones con incógnitas",
        topics: [
          { name: "Suma con cantidades desconocidas" },
          { name: "Productos con cantidades desconocidas" },
          { name: "División con cantidades desconocidas" }
        ]
      }
    ]
  }
];
