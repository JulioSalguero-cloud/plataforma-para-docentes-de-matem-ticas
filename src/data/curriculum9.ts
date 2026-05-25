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

export const CURRICULUM_9_GRADE: CurriculumUnit[] = [
  {
    number: 1,
    name: "Multiplicación de polinomios",
    lessons: [
      {
        number: 1,
        name: "Producto de binomios por binomios",
        topics: [
          { name: "Producto de monomios y binomios" },
          { name: "Producto de binomios y trinomios" },
          { name: "Producto de polinomio por polinomio" }
        ]
      },
      {
        number: 2,
        name: "Productos notables",
        topics: [
          { name: "Los productos notables" },
          { name: "Producto de la suma de dos términos por su diferencia" },
          { name: "Productos notables mediante sustitución de variables" }
        ]
      },
      {
        number: 3,
        name: "Combinación y valor numérico",
        topics: [
          { name: "Combinación de productos notables" },
          { name: "Cuadrado de un trinomio" },
          { name: "Valor numérico utilizando productos notables" }
        ]
      },
      {
        number: 4,
        name: "Conceptos de factoreo",
        topics: [
          { name: "El factoreo" },
          { name: "Factor común monomio" },
          { name: "Factorización de trinomios de la forma x² + (a + b)x + ab" }
        ]
      },
      {
        number: 5,
        name: "Factorizaciones especiales",
        topics: [
          { name: "Factorización de trinomios cuadrados perfectos" },
          { name: "Factorización de diferencia de cuadrados" },
          { name: "Cambio de variable en la factorización de polinomios" }
        ]
      },
      {
        number: 6,
        name: "Factorización y aplicaciones",
        topics: [
          { name: "Factorización de polinomios" },
          { name: "Combinación de factorizaciones" },
          { name: "Cálculo de operaciones aritméticas y de áreas usando factorización" },
          { name: "Solución de problemas aplicando factoreo" }
        ]
      }
    ]
  },
  {
    number: 2,
    name: "Raíz cuadrada",
    lessons: [
      {
        number: 7,
        name: "Representación y órdenes",
        topics: [
          { name: "Representación de un número con radical" },
          { name: "Raíces cuadradas exactas" },
          { name: "Orden en las raíces" }
        ]
      },
      {
        number: 8,
        name: "Números reales y operaciones",
        topics: [
          { name: "Los números racionales e irracionales" },
          { name: "La conversión de los números decimales" },
          { name: "Multiplicación y división de raíces cuadradas" }
        ]
      },
      {
        number: 9,
        name: "Simplificación de raíces",
        topics: [
          { name: "Los radicales" },
          { name: "Multiplicación de un coeficiente con una raíz cuadrada" },
          { name: "La simplificación de radicales" }
        ]
      },
      {
        number: 10,
        name: "Racionalización y operaciones combinadas",
        topics: [
          { name: "Multiplicación de raíces cuadradas simplificando" },
          { name: "La racionalización" },
          { name: "Suma y resta de radicales" }
        ]
      },
      {
        number: 11,
        name: "Aplicaciones con radicales",
        topics: [
          { name: "La suma y resta de radicales simplificando" },
          { name: "Las operaciones combinadas con radicales" },
          { name: "Problemas de aplicación" }
        ]
      }
    ]
  },
  {
    number: 3,
    name: "Ecuaciones cuadráticas",
    lessons: [
      {
        number: 12,
        name: "Definición y soluciones básicas",
        topics: [
          { name: "Definición y planteamiento de ecuaciones cuadráticas" },
          { name: "Solución de ecuaciones cuadráticas incompletas" }
        ]
      },
      {
        number: 13,
        name: "Métodos de factorización y completación",
        topics: [
          { name: "Ecuaciones cuadráticas de la forma (x + m)² = n" },
          { name: "Ecuaciones cuadráticas de las formas x² + bx = 0 y x² + 2ax + a² = 0" },
          { name: "Solución de ecuaciones de la forma (x + a)(x + b) = 0" },
          { name: "Solución de ecuaciones de segundo grado utilizando geometría" },
          { name: "Solución por complementación de cuadrados" }
        ]
      },
      {
        number: 14,
        name: "Fórmula general y aplicaciones",
        topics: [
          { name: "Solución por fórmula general" },
          { name: "Resolución de ecuaciones cuadráticas" },
          { name: "Otras formas de solución" },
          { name: "Solución de situaciones problemáticas" }
        ]
      }
    ]
  },
  {
    number: 4,
    name: "Función cuadrática de la forma y = ax² + c",
    lessons: [
      {
        number: 15,
        name: "Constantes y variables cuadráticas",
        topics: [
          { name: "Constante de proporcionalidad directa" },
          { name: "Función cuadrática" },
          { name: "Función y = ax²" },
          { name: "Función y = -ax²" }
        ]
      },
      {
        number: 16,
        name: "Características, intervalos y ecuaciones",
        topics: [
          { name: "Características de la función y = ax²" },
          { name: "Valores de y correspondientes a valores de x en la función y = ax²" },
          { name: "Función y = ax² + c" },
          { name: "Condiciones iniciales para encontrar la ecuación de una función" }
        ]
      }
    ]
  },
  {
    number: 5,
    name: "Figuras semejantes",
    lessons: [
      {
        number: 17,
        name: "Segmentos proporcionales y semejanza",
        topics: [
          { name: "Segmentos proporcionales" },
          { name: "Figuras semejantes" },
          { name: "Razón de semejanza" }
        ]
      },
      {
        number: 18,
        name: "Homotecia y criterios",
        topics: [
          { name: "Figuras homotéticas" },
          { name: "Criterios de semejanza de triángulos" },
          { name: "Teorema de la base media" }
        ]
      },
      {
        number: 19,
        name: "Paralelismo y puntos medios",
        topics: [
          { name: "Puntos medios de un cuadrilátero" },
          { name: "Segmentos paralelos de un triángulo" },
          { name: "Proporcionalidad y paralelismo" }
        ]
      },
      {
        number: 20,
        name: "Semejanza en mapas y áreas",
        topics: [
          { name: "Distancia entre dos puntos en un mapa" },
          { name: "Áreas de triángulos semejantes" },
          { name: "Volúmenes de sólidos semejantes" },
          { name: "Aplicación de triángulos semejantes" }
        ]
      }
    ]
  },
  {
    number: 6,
    name: "Teorema de Pitágoras",
    lessons: [
      {
        number: 21,
        name: "Hipotenusas y demostración",
        topics: [
          { name: "Hipotenusa de un triángulo rectángulo por medio de áreas" },
          { name: "Hipotenusa de un triángulo rectángulo en el plano cartesiano" },
          { name: "Demostraciones del teorema de Pitágoras" }
        ]
      },
      {
        number: 22,
        name: "Alturas y catetos",
        topics: [
          { name: "Medida de un cateto" },
          { name: "Cálculo de longitudes en un triángulo rectángulo" },
          { name: "Teorema de Pitágoras en triángulos notables" }
        ]
      },
      {
        number: 23,
        name: "Sólidos y aplicaciones directas",
        topics: [
          { name: "El recíproco del teorema de Pitágoras" },
          { name: "Altura y volumen del cono" },
          { name: "Altura y volumen de la pirámide cuadrangular" }
        ]
      },
      {
        number: 24,
        name: "Polígonos de Pitágoras",
        topics: [
          { name: "Diagonales de un ortoedro" },
          { name: "Área de hexágonos" },
          { name: "Figuras y cuerpos geométricos" },
          { name: "Aplicaciones del teorema de Pitágoras" }
        ]
      }
    ]
  },
  {
    number: 7,
    name: "Ángulo inscrito y central",
    lessons: [
      {
        number: 25,
        name: "Circunferencia y arcos",
        topics: [
          { name: "Elementos de la circunferencia" },
          { name: "Ángulos inscritos en la circunferencia" },
          { name: "Ángulo inscrito con lado igual al diámetro de la circunferencia" }
        ]
      },
      {
        number: 26,
        name: "Relación entre ángulos",
        topics: [
          { name: "Ángulo central interior a un ángulo inscrito" },
          { name: "Teorema del ángulo inscrito" },
          { name: "Ángulos que subtienden arcos iguales" }
        ]
      },
      {
        number: 27,
        name: "Tangentes y triángulos",
        topics: [
          { name: "Construcción de rectas tangentes a la circunferencia" },
          { name: "Cuerdas y arcos congruentes" },
          { name: "Ángulo inscrito y triángulos semejantes" }
        ]
      },
      {
        number: 28,
        name: "Cuerdas y tangencias avanzadas",
        topics: [
          { name: "Paralelismo entre cuerdas" },
          { name: "Circunferencia a partir de cuatro puntos" },
          { name: "Ángulo semiinscrito" }
        ]
      }
    ]
  },
  {
    number: 8,
    name: "Medidas de dispersión",
    lessons: [
      {
        number: 29,
        name: "Rangos y varianzas",
        topics: [
          { name: "Rango y desviación respecto a la media" },
          { name: "Varianza y desviación típica para datos no agrupados" },
          { name: "Organización de la información" },
          { name: "Media aritmética y rango para datos agrupados" }
        ]
      },
      {
        number: 30,
        name: "Desviación para agrupados",
        topics: [
          { name: "Varianza y desviación típica para series agrupadas" },
          { name: "Problemas de aplicación con medidas de dispersión" },
          { name: "Propiedades de la desviación típica" }
        ]
      }
    ]
  }
];
