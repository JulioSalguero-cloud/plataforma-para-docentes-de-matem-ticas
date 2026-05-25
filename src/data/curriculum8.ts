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

export const CURRICULUM_8_GRADE: CurriculumUnit[] = [
  {
    number: 1,
    name: "Operaciones algebraicas",
    lessons: [
      {
        number: 1,
        name: "Operaciones con polinomios",
        topics: [
          { name: "Los polinomios" },
          { name: "Suma y resta de polinomios" },
          { name: "La multiplicación de polinomios por un número" }
        ]
      },
      {
        number: 2,
        name: "División de polinomios y monomios",
        topics: [
          { name: "La división de polinomios" },
          { name: "Operaciones combinadas de polinomios con división por un número" },
          { name: "La multiplicación de monomios" }
        ]
      },
      {
        number: 3,
        name: "Operaciones combinadas y valor numérico",
        topics: [
          { name: "División de monomios y operaciones combinadas" },
          { name: "Valor numérico" },
          { name: "Aplicación de las expresiones algebraicas" }
        ]
      }
    ]
  },
  {
    number: 2,
    name: "Sistema de ecuaciones de primer grado con dos incógnitas",
    lessons: [
      {
        number: 4,
        name: "Método de reducción",
        topics: [
          { name: "Sistema de ecuaciones con dos incógnitas" },
          { name: "Solución de un sistema de dos ecuaciones lineales" },
          { name: "Método de reducción por sustracción" }
        ]
      },
      {
        number: 5,
        name: "Método de reducción y de sustitución",
        topics: [
          { name: "Método de reducción por adición" },
          { name: "Método de reducción" },
          { name: "El método de sustitución" }
        ]
      },
      {
        number: 6,
        name: "Sistemas complejos y coeficientes",
        topics: [
          { name: "Método más conveniente al resolver un sistema de ecuaciones" },
          { name: "Sistema de ecuaciones con coeficientes decimales" },
          { name: "Sistemas de ecuaciones con coeficientes fraccionarios" },
          { name: "Sistema de ecuaciones simultáneas con signos de agrupación" }
        ]
      },
      {
        number: 7,
        name: "Ecuaciones ax + by + c = 0 y aplicaciones",
        topics: [
          { name: "Resolución de un sistema de ecuaciones con dos incógnitas de la forma ax + by + c = 0" },
          { name: "Aplicaciones de los sistemas de ecuaciones en geometría y ciencias naturales" },
          { name: "Aplicaciones de los sistemas de ecuaciones en porcentajes, razones y proporciones" }
        ]
      }
    ]
  },
  {
    number: 3,
    name: "Función lineal",
    lessons: [
      {
        number: 8,
        name: "Conceptos de la función lineal",
        topics: [
          { name: "Función lineal" },
          { name: "Identificación de funciones lineales" },
          { name: "Sentido de la razón de cambio" }
        ]
      },
      {
        number: 9,
        name: "Gráfica y pendiente de y = ax + b",
        topics: [
          { name: "Características de la función y = ax + b" },
          { name: "Relación entre las gráficas de las funciones y = ax y y = ax + b" },
          { name: "Uso del significado de la razón de cambio al resolver problemas" },
          { name: "Pendiente e intercepto de la función lineal" }
        ]
      },
      {
        number: 10,
        name: "Relaciones lineales y tablas",
        topics: [
          { name: "La función lineal y su relación con la ecuación, la gráfica y la tabla de valores" },
          { name: "Gráfica de la función lineal, dada la pendiente y el intercepto" },
          { name: "Relación entre la ecuación y la gráfica de la función y = ax + b" }
        ]
      },
      {
        number: 11,
        name: "Ecuación lineal a partir de puntos",
        topics: [
          { name: "Los valores de y cuando se delimitan los valores de x" },
          { name: "Expresión y = ax + b mediante la lectura de su gráfica" },
          { name: "Ecuación y = ax + b a partir de un punto en la gráfica y la pendiente" }
        ]
      },
      {
        number: 12,
        name: "Intersecciones y trazos de gráficas",
        topics: [
          { name: "Ecuación y = ax + b cuando se conocen dos puntos" },
          { name: "Trazo de la gráfica de una ecuación de primer grado con dos incógnitas" },
          { name: "Gráfica de la función lineal utilizando las intersecciones" }
        ]
      },
      {
        number: 13,
        name: "Gráficas de la forma by = c y de ax = c",
        topics: [
          { name: "Gráfica de las ecuaciones by = c y ax = c" },
          { name: "Intercepto de la gráfica de dos ecuaciones de la forma ax + by + c = 0" },
          { name: "Aplicaciones de la función lineal" }
        ]
      }
    ]
  },
  {
    number: 4,
    name: "Paralelismo y ángulos de un polígono",
    lessons: [
      {
        number: 14,
        name: "Ángulos en polígonos",
        topics: [
          { name: "Suma de ángulos internos en un polígono" },
          { name: "Suma de ángulos externos de un polígono" },
          { name: "Ángulos internos y externos de un polígono regular" }
        ]
      },
      {
        number: 15,
        name: "Ángulos correspondientes y alternos",
        topics: [
          { name: "Ángulos opuestos por el vértice, correspondientes y alternos" },
          { name: "Caracterización de los ángulos correspondientes" },
          { name: "Caracterización de los ángulos alternos" }
        ]
      },
      {
        number: 16,
        name: "Demostraciones y rectas paralelas",
        topics: [
          { name: "Demostraciones" },
          { name: "Aplicaciones de ángulos entre rectas paralelas" }
        ]
      }
    ]
  },
  {
    number: 5,
    name: "Criterio de congruencia de triángulos",
    lessons: [
      {
        number: 17,
        name: "Bases de congruencia",
        topics: [
          { name: "Congruencia de dos figuras" },
          { name: "Los criterios de congruencia de triángulos" },
          { name: "Criterio de congruencia: ángulo, lado, ángulo" }
        ]
      },
      {
        number: 18,
        name: "Aplicaciones de los criterios",
        topics: [
          { name: "Criterio de congruencia: lado, ángulo, lado" },
          { name: "Aplicaciones de los criterios de congruencia" }
        ]
      }
    ]
  },
  {
    number: 6,
    name: "Características de triángulos y cuadriláteros",
    lessons: [
      {
        number: 19,
        name: "Triángulos isósceles",
        topics: [
          { name: "Triángulos isósceles" },
          { name: "Teorema del triángulo isósceles" },
          { name: "Características de la bisectriz en un triángulo isósceles" }
        ]
      },
      {
        number: 20,
        name: "Equiláteros y triángulos rectángulos",
        topics: [
          { name: "Un triángulo equilátero es equiángulo" },
          { name: "Recíprocos de teoremas en triángulos isósceles y equiláteros" },
          { name: "Congruencia de triángulos rectángulos" }
        ]
      },
      {
        number: 21,
        name: "Bisectrices e incentros en cuadriláteros",
        topics: [
          { name: "Condición necesaria y suficiente" },
          { name: "Bisectriz e incentro" },
          { name: "Características de un cuadrilátero para ser paralelogramo" }
        ]
      },
      {
        number: 22,
        name: "Diagonales de rectángulos y rombos",
        topics: [
          { name: "Diagonales de un paralelogramo" },
          { name: "Ángulos y lados de un paralelogramo" },
          { name: "Diagonales de los rectángulos y los rombos" }
        ]
      },
      {
        number: 23,
        name: "Rectángulos y perpendiculares",
        topics: [
          { name: "Diagonales de un rectángulo y el triángulo rectángulo" },
          { name: "El recíproco de las características de los rectángulos" },
          { name: "Segmentos perpendiculares entre rectas paralelas" }
        ]
      }
    ]
  },
  {
    number: 7,
    name: "Área y volumen de sólidos geométricos",
    lessons: [
      {
        number: 24,
        name: "Sólidos de revolución y pirámides",
        topics: [
          { name: "Cuerpos de revolución" },
          { name: "Características del cono y la esfera" },
          { name: "Volumen del prisma y el cilindro" },
          { name: "Área y volumen de una pirámide regular" }
        ]
      },
      {
        number: 25,
        name: "Volúmenes de pirámides, conos y esferas",
        topics: [
          { name: "Volumen de una pirámide triangular" },
          { name: "Volumen del cono" },
          { name: "Volumen de la esfera" },
          { name: "Volumen de un sólido compuesto" }
        ]
      },
      {
        number: 26,
        name: "Superficies de conos y esferas",
        topics: [
          { name: "Área del cono" },
          { name: "Área de la esfera" },
          { name: "Área superficial de un sólido compuesto" }
        ]
      }
    ]
  },
  {
    number: 8,
    name: "Organización y análisis de datos estadísticos",
    lessons: [
      {
        number: 27,
        name: "Gráficas y marcas de clase",
        topics: [
          { name: "Presentación de la información" },
          { name: "Marca de clase o punto medio (Pm)" },
          { name: "Las gráficas" },
          { name: "El polígono de frecuencia" }
        ]
      },
      {
        number: 28,
        name: "Medidas de centralización",
        topics: [
          { name: "Frecuencia acumulada" },
          { name: "Las medidas de centralización" },
          { name: "La media aritmética" }
        ]
      },
      {
        number: 29,
        name: "Propiedades de tendencia central para datos agrupados",
        topics: [
          { name: "Propiedades de la media aritmética" },
          { name: "Valor aproximado de la mediana y la moda para datos agrupados" },
          { name: "Propiedades de las medidas de tendencia central" }
        ]
      },
      {
        number: 30,
        name: "Notación científica y aproximaciones",
        topics: [
          { name: "Valor aproximado" },
          { name: "Dígitos significativos" },
          { name: "Notación científica" }
        ]
      }
    ]
  }
];
