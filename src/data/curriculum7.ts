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

export const CURRICULUM_7_GRADE: CurriculumUnit[] = [
  {
    number: 1,
    name: "Números positivos, negativos y el cero",
    lessons: [
      {
        number: 1,
        name: "Concepto y orden de números positivos y negativos",
        topics: [
          { name: "La definición del conjunto de los números enteros" },
          { name: "La representación y orden de Z en la recta numérica" },
          { name: "El valor absoluto de los números enteros" },
          { name: "Desplazamiento en los enteros" }
        ]
      }
    ]
  },
  {
    number: 2,
    name: "Suma y resta de números positivos, negativos y el cero",
    lessons: [
      {
        number: 2,
        name: "Suma de números positivos, negativos y el cero",
        topics: [
          { name: "La suma en los enteros" },
          { name: "Suma con decimales y fracciones" },
          { name: "Propiedades conmutativa y asociativa de la suma" }
        ]
      },
      {
        number: 3,
        name: "Resta y operaciones combinadas con enteros y decimales",
        topics: [
          { name: "La resta de números positivos y negativos" },
          { name: "Expresión de sumas y restas combinadas" },
          { name: "Sumas y restas combinadas" }
        ]
      }
    ]
  },
  {
    number: 3,
    name: "Multiplicación y división de números positivos, negativos y el cero",
    lessons: [
      {
        number: 4,
        name: "Multiplicación y propiedades",
        topics: [
          { name: "La multiplicación de números positivos, negativos y el cero" },
          { name: "Las propiedades de la multiplicación" },
          { name: "Signo del producto de una multiplicación" }
        ]
      },
      {
        number: 5,
        name: "Potenciación y división",
        topics: [
          { name: "La potenciación de números enteros" },
          { name: "La división de números positivos, negativos y el cero" },
          { name: "La división expresada como multiplicación" }
        ]
      },
      {
        number: 6,
        name: "Operaciones combinadas y propiedad distributiva",
        topics: [
          { name: "Multiplicación y división combinadas" },
          { name: "Operaciones combinadas" },
          { name: "Propiedad distributiva de la multiplicación" }
        ]
      },
      {
        number: 7,
        name: "Múltiplos, divisores y factores primos",
        topics: [
          { name: "Mínimo común múltiplo (m.c.m.) y máximo común divisor (m.c.d.)" },
          { name: "Números primos y números compuestos" },
          { name: "La descomposición de números compuestos en factores primos" },
          { name: "Problemas aplicando el mínimo común múltiplo y el máximo común divisor" }
        ]
      }
    ]
  },
  {
    number: 4,
    name: "Comunicación con símbolos",
    lessons: [
      {
        number: 8,
        name: "Patrones y expresiones algebraicas",
        topics: [
          { name: "Patrones numéricos" },
          { name: "La expresión algebraica" },
          { name: "Expresión algebraica con más de una variable" }
        ]
      },
      {
        number: 9,
        name: "Reglas de escritura en expresiones algebraicas",
        topics: [
          { name: "El signo × en expresiones algebraicas" },
          { name: "La potencia de una expresión algebraica" },
          { name: "El signo ÷ en expresiones algebraicas" },
          { name: "Expresiones algebraicas con multiplicaciones y divisiones" }
        ]
      },
      {
        number: 10,
        name: "Traducción de lenguaje cotidiano a algebraico",
        topics: [
          { name: "Traducción del lenguaje coloquial al algebraico" },
          { name: "Lenguaje algebraico y cotidiano en los porcentajes" },
          { name: "Traducción del lenguaje algebraico al coloquial" }
        ]
      },
      {
        number: 11,
        name: "Valor numérico y operaciones con expresiones algebraicas",
        topics: [
          { name: "El valor numérico" },
          { name: "Valor numérico de expresiones racionales, cuadráticas y de más de una variable" },
          { name: "Multiplicación de un término algebraico por un número" }
        ]
      },
      {
        number: 12,
        name: "Operaciones complejas con términos algebraicos",
        topics: [
          { name: "División de un término algebraico entre un número" },
          { name: "Multiplicación de una expresión algebraica de dos términos por un número" },
          { name: "División de una expresión algebraica de dos términos entre un número" },
          { name: "Multiplicación de expresiones algebraicas fraccionarias por un número" }
        ]
      },
      {
        number: 13,
        name: "Reducción, suma y resta de expresiones",
        topics: [
          { name: "La reducción de términos semejantes" },
          { name: "Suma de dos expresiones algebraicas" },
          { name: "Resta de dos expresiones algebraicas" }
        ]
      },
      {
        number: 14,
        name: "Operaciones combinadas e igualdades",
        topics: [
          { name: "Operaciones combinadas de expresiones algebraicas" },
          { name: "Igualdad de expresiones algebraicas" },
          { name: "Desigualdades lineales" }
        ]
      }
    ]
  },
  {
    number: 5,
    name: "Ecuaciones de primer grado",
    lessons: [
      {
        number: 15,
        name: "Igualdad matemática y solución de ecuaciones",
        topics: [
          { name: "Igualdades numéricas y algebraicas" },
          { name: "Solución de una ecuación" },
          { name: "Propiedades de una igualdad matemática" }
        ]
      },
      {
        number: 16,
        name: "Ecuaciones sencillas y transposición",
        topics: [
          { name: "Solución de ecuaciones de primer grado" },
          { name: "Método de transposición de términos" },
          { name: "Solución de ecuaciones de la forma ax = b" },
          { name: "Ecuaciones de la forma ax + b = c" }
        ]
      },
      {
        number: 17,
        name: "Ecuaciones con incógnitas a ambos lados",
        topics: [
          { name: "Ecuación de primer grado con incógnitas en ambos miembros" },
          { name: "Ecuaciones con signos de agrupación" },
          { name: "Ecuaciones con soluciones fraccionarias o decimales" }
        ]
      },
      {
        number: 18,
        name: "Ecuaciones con decimales, fracciones y resolución de problemas",
        topics: [
          { name: "Ecuaciones de primer grado con coeficientes y términos decimales" },
          { name: "Ecuaciones con términos y coeficientes fraccionarios" },
          { name: "Resolución de problemas con ecuaciones" },
          { name: "Solución de problemas" }
        ]
      }
    ]
  },
  {
    number: 6,
    name: "Proporcionalidad directa e inversa",
    lessons: [
      {
        number: 19,
        name: "Bases de funciones y proporcionalidad",
        topics: [
          { name: "Las funciones" },
          { name: "Relaciones de proporcionalidad" },
          { name: "Representación de valores de variables de proporcionalidad directa" }
        ]
      },
      {
        number: 20,
        name: "Proporcionalidad con variables negativas",
        topics: [
          { name: "Proporcionalidad directa con variables negativas" },
          { name: "Proporcionalidad directa con constante negativa" },
          { name: "Plano cartesiano" }
        ]
      },
      {
        number: 21,
        name: "Gráficas de proporcionalidad directa e inversa",
        topics: [
          { name: "Gráfica de una relación de proporcionalidad directa" },
          { name: "Representación gráfica de cantidades directamente proporcionales" },
          { name: "La proporcionalidad inversa" },
          { name: "Gráfica de una relación de proporcionalidad inversa" }
        ]
      },
      {
        number: 22,
        name: "Regla de tres",
        topics: [
          { name: "La regla de tres simple" },
          { name: "Aplicación de la regla de tres simple directa en porcentajes" },
          { name: "Conversión de unidades de medida aplicando regla de tres simple directa" },
          { name: "La regla de tres simple inversa" }
        ]
      }
    ]
  },
  {
    number: 7,
    name: "Gráfica de faja y circular",
    lessons: [
      {
        number: 23,
        name: "Visualización e interpretación de datos",
        topics: [
          { name: "La gráfica de faja" },
          { name: "La gráfica circular" }
        ]
      }
    ]
  },
  {
    number: 8,
    name: "Figuras planas y construcción de cuerpos geométricos",
    lessons: [
      {
        number: 24,
        name: "Rectas, segmentos y traslaciones",
        topics: [
          { name: "Rectas y segmentos" },
          { name: "Transformaciones de figuras" },
          { name: "Traslación de figuras" }
        ]
      },
      {
        number: 25,
        name: "Simetría, rotaciones y congruencia",
        topics: [
          { name: "Simetría" },
          { name: "Rotación" },
          { name: "Figuras congruentes" }
        ]
      },
      {
        number: 26,
        name: "Círculos y trazos geométricos",
        topics: [
          { name: "Elementos de un círculo" },
          { name: "Características de dos círculos que se intersecan" },
          { name: "Construcción de figuras planas utilizando regla y compás" },
          { name: "Trazos de rectas perpendiculares con regla y compás" }
        ]
      },
      {
        number: 27,
        name: "Mediatrices, bisectrices y tangentes",
        topics: [
          { name: "Distancia en el plano" },
          { name: "Mediatriz de un segmento" },
          { name: "Bisectriz de un ángulo" },
          { name: "Trazo de la recta tangente a una circunferencia" }
        ]
      },
      {
        number: 28,
        name: "Áreas, arcos e incentros",
        topics: [
          { name: "Longitud de arco" },
          { name: "Área de un sector circular" },
          { name: "Bisectriz e incentro" },
          { name: "Sólidos geométricos" }
        ]
      },
      {
        number: 29,
        name: "Poliedros y geometría espacial",
        topics: [
          { name: "Poliedros regulares" },
          { name: "Rectas y planos en el espacio" },
          { name: "Distancia de un punto a un plano" },
          { name: "Cuerpos de revolución" }
        ]
      },
      {
        number: 30,
        name: "Áreas superficiales y volumen",
        topics: [
          { name: "Proyecciones ortogonales" },
          { name: "Patrones de prismas y área total" },
          { name: "Patrones de pirámides y área total" },
          { name: "Patrones de cilindros y área total" }
        ]
      }
    ]
  }
];
