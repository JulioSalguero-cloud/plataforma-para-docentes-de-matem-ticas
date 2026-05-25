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

export const CURRICULUM_4_GRADE: CurriculumUnit[] = [
  {
    number: 1,
    name: "Números y operaciones de suma y resta",
    lessons: [
      {
        number: 1,
        name: "Habilidades numéricas",
        topics: [
          { name: "Números naturales hasta 100,000" },
          { name: "Números hasta un millón" },
          { name: "Sistema de numeración decimal" },
          { name: "Ubicación de números en la recta numérica" }
        ]
      },
      {
        number: 2,
        name: "Comparación y Aproximación",
        topics: [
          { name: "Comparación de números de cinco o seis cifras" },
          { name: "Aproximación de números de cinco y seis cifras" },
          { name: "Suma y resta con números de cinco y seis cifras" },
          { name: "Problemas de sumas y restas" }
        ]
      }
    ]
  },
  {
    number: 2,
    name: "Figuras y cuerpos geométricos",
    lessons: [
      {
        number: 3,
        name: "Ángulos",
        topics: [
          { name: "Medición de ángulos usando el transportador" },
          { name: "Clasificación de ángulos" },
          { name: "Construcción de ángulos" }
        ]
      },
      {
        number: 4,
        name: "Triángulos y Cuadriláteros",
        topics: [
          { name: "Clasificación y construcción de triángulos" },
          { name: "Clasificación de cuadriláteros" },
          { name: "Características y construcción de los paralelogramos" }
        ]
      },
      {
        number: 5,
        name: "Rombos, Trapecios y Cuerpos",
        topics: [
          { name: "Características y construcción de rombos" },
          { name: "Construcción de trapecios" },
          { name: "Diagonales de un cuadrilátero" },
          { name: "Elementos de cuerpos geométricos" }
        ]
      }
    ]
  },
  {
    number: 3,
    name: "Multiplicación de números naturales",
    lessons: [
      {
        number: 6,
        name: "Multiplicación por una cifra y de base",
        topics: [
          { name: "Multiplicación por números de una cifra" },
          { name: "Multiplicación de números de dos cifras por 10 o por 100" }
        ]
      },
      {
        number: 7,
        name: "Multiplicación por dos cifras",
        topics: [
          { name: "Multiplicación descomponiendo el multiplicador" },
          { name: "Multiplicación por números de dos cifras" },
          { name: "Multiplicación de números de cuatro cifras por números de dos cifras" }
        ]
      },
      {
        number: 8,
        name: "Multiplicación de tres cifras y Propiedades",
        topics: [
          { name: "Multiplicación por números de tres cifras" },
          { name: "Propiedad conmutativa de la multiplicación" },
          { name: "Propiedad asociativa de la multiplicación" }
        ]
      }
    ]
  },
  {
    number: 4,
    name: "Números decimales",
    lessons: [
      {
        number: 9,
        name: "Decimales hasta las décimas",
        topics: [
          { name: "Números decimales hasta las décimas, menores que la unidad" },
          { name: "Números decimales hasta las décimas, mayores que la unidad" },
          { name: "Ubicación de números decimales en la recta numérica" },
          { name: "Comparaciones entre decimales y fracciones" }
        ]
      },
      {
        number: 10,
        name: "Centésimas, milésimas y valor posicional",
        topics: [
          { name: "Números decimales hasta las centésimas" },
          { name: "Números decimales hasta las milésimas" },
          { name: "Números decimales en la tabla de valores posicionales" },
          { name: "Sistema posicional de los números decimales" }
        ]
      }
    ]
  },
  {
    number: 5,
    name: "División",
    lessons: [
      {
        number: 11,
        name: "Bases de la División",
        topics: [
          { name: "División a través del reparto equitativo" },
          { name: "División descomponiendo el dividendo" },
          { name: "División en forma vertical sin residuo" },
          { name: "División en forma vertical con residuo" }
        ]
      },
      {
        number: 12,
        name: "División entre una cifra",
        topics: [
          { name: "Caso especial de la división entre números de una cifra" },
          { name: "División con cociente de una cifra" },
          { name: "División utilizando el reparto equitativo" },
          { name: "División de números de tres cifras entre números de una cifra" }
        ]
      },
      {
        number: 13,
        name: "División especial y con decenas",
        topics: [
          { name: "Caso especial de la división con dividendo de tres cifras y divisor de una cifra" },
          { name: "División con cociente de dos cifras" },
          { name: "División entre decenas con la técnica de reparto" },
          { name: "División aproximando el dividendo y divisor" }
        ]
      },
      {
        number: 14,
        name: "División de dos cifras entre dos cifras",
        topics: [
          { name: "División de números de dos cifras entre números de dos cifras" },
          { name: "División en forma vertical con residuo, aproximando el dividendo y divisor" },
          { name: "División de números de tres cifras entre números de dos cifras" },
          { name: "División en forma vertical con y sin residuo" }
        ]
      },
      {
        number: 15,
        name: "Propiedades y operaciones combinadas",
        topics: [
          { name: "Propiedades de la división" },
          { name: "Operaciones combinadas de suma y resta" },
          { name: "Operaciones combinadas de suma o resta y de multiplicación o división" }
        ]
      },
      {
        number: 16,
        name: "Leyes y Jerarquías",
        topics: [
          { name: "Operaciones combinadas sin paréntesis" },
          { name: "Propiedad distributiva de la multiplicación sobre la suma y la resta" },
          { name: "Propiedades conmutativa y asociativa para la suma y el producto" }
        ]
      },
      {
        number: 17,
        name: "Gráfica de cintas e incógnitas",
        topics: [
          { name: "Dividendo o divisor desconocido" },
          { name: "Gráfica de cintas con cantidad de veces desconocida" },
          { name: "Gráfica de cintas con cantidad base desconocida" }
        ]
      }
    ]
  },
  {
    number: 6,
    name: "Áreas de cuadrados y rectángulos",
    lessons: [
      {
        number: 18,
        name: "Superficies y Centímetro cuadrado",
        topics: [
          { name: "Superficies compuestas por cuadrados de lado 1 cm" },
          { name: "Área de figuras en centímetros cuadrados" },
          { name: "Área de un cuadrado" }
        ]
      },
      {
        number: 19,
        name: "Rectángulos y Figuras compuestas",
        topics: [
          { name: "Área de un rectángulo" },
          { name: "Área de figuras compuestas" },
          { name: "Área de figuras compuestas transformando en cuadrados o en rectángulos" }
        ]
      },
      {
        number: 20,
        name: "Metro cuadrado, Kilómetro y Hectárea",
        topics: [
          { name: "Áreas utilizando el metro cuadrado" },
          { name: "Áreas de figuras utilizando la hectárea" },
          { name: "Áreas utilizando el kilómetro cuadrado" }
        ]
      }
    ]
  },
  {
    number: 7,
    name: "Operaciones con números decimales",
    lessons: [
      {
        number: 21,
        name: "Bases de operaciones con decimales",
        topics: [
          { name: "Multiplicación abreviada por 10, 100 y 1,000" },
          { name: "División de números entre 10, 100 y 1,000" },
          { name: "Comparación de números decimales" },
          { name: "Redondeo de números decimales" }
        ]
      },
      {
        number: 22,
        name: "Suma de decimales",
        topics: [
          { name: "Suma de números decimales sin llevar" },
          { name: "Suma de números decimales hasta las décimas, llevando" },
          { name: "Suma de números decimales" },
          { name: "Suma de números decimales con cantidades distintas de cifras decimales" }
        ]
      },
      {
        number: 23,
        name: "Resta de decimales",
        topics: [
          { name: "Suma de naturales y de números decimales" },
          { name: "Resta de números decimales hasta las décimas" },
          { name: "Resta de números decimales hasta las centésimas" },
          { name: "Resta de números decimales de naturales y viceversa" }
        ]
      }
    ]
  },
  {
    number: 8,
    name: "Fracciones",
    lessons: [
      {
        number: 24,
        name: "Tipos de Fracciones y Lectura",
        topics: [
          { name: "Lectura y escritura de fracciones propias e impropias" },
          { name: "Fracciones propias e impropias y números mixtos" },
          { name: "Representación gráfica y como fracción impropia de un número natural" },
          { name: "Fracciones impropias y números mixtos en la recta numérica" }
        ]
      },
      {
        number: 25,
        name: "Conversión de fracciones y Homogeneización",
        topics: [
          { name: "Conversión de un número mixto a fracción impropia" },
          { name: "Conversión de fracciones impropias a números mixtos" },
          { name: "Comparación de fracciones homogéneas" },
          { name: "Fracciones equivalentes por amplificación" }
        ]
      },
      {
        number: 26,
        name: "Simplificación e Introducción a la Suma",
        topics: [
          { name: "Reducción de fracciones a la mínima expresión" },
          { name: "Comparación de fracciones" },
          { name: "Suma de fracciones homogéneas con resultado fracción propia" },
          { name: "Suma de fracciones homogéneas con resultado número mixto" }
        ]
      },
      {
        number: 27,
        name: "Suma de mixtos y Restas homogéneas",
        topics: [
          { name: "Suma de números mixtos sin llevar a la parte entera" },
          { name: "Suma de números mixtos llevando a la parte entera" },
          { name: "Resta de fracciones homogéneas" },
          { name: "Resta de números mixtos con fracciones propias sin prestar" }
        ]
      },
      {
        number: 28,
        name: "Restas complejas y operaciones combinadas",
        topics: [
          { name: "Resta números mixtos con fracciones propias prestando" },
          { name: "Resta de números mixtos prestando a la parte entera" },
          { name: "Operaciones combinadas de suma y resta con o sin paréntesis" },
          { name: "Operaciones combinadas de suma y resta de números mixtos" }
        ]
      }
    ]
  },
  {
    number: 9,
    name: "Medidas y representación de datos",
    lessons: [
      {
        number: 29,
        name: "Medidas de Peso (Arrobas y Quintales)",
        topics: [
          { name: "Conversiones entre arrobas y quintales" },
          { name: "Suma de pesos" },
          { name: "Resta de pesos en arrobas, libras y quintales" }
        ]
      },
      {
        number: 30,
        name: "Fechas, Tablas y Pictogramas",
        topics: [
          { name: "Días transcurridos entre dos fechas" },
          { name: "Elaboración de tablas de doble entrada" },
          { name: "Interpretación de tablas de doble entrada" },
          { name: "El pictograma. Construcción" }
        ]
      }
    ]
  }
];
