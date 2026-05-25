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

export const CURRICULUM_3_GRADE: CurriculumUnit[] = [
  {
    number: 1,
    name: "Números hasta 10,000",
    lessons: [
      {
        number: 1,
        name: "Habilidades numéricas y Valor Posicional",
        topics: [
          { name: "Números naturales hasta 10,000" },
          { name: "Lectura y escritura de números hasta 9,999" },
          { name: "Composición y descomposición de números de cuatro cifras" },
          { name: "Equivalencia y forma desarrollada" }
        ]
      },
      {
        number: 2,
        name: "Orden y Recta Numérica",
        topics: [
          { name: "Comparación de números de cuatro cifras" },
          { name: "Ubicación de números en la recta numérica: de 10 en 10 o de 1 en 1" },
          { name: "Ubicación de números en la recta numérica: de 1,000 en 1,000 o de 100 en 100" },
          { name: "Comparación de números en la recta numérica" }
        ]
      },
      {
        number: 3,
        name: "Aproximaciones",
        topics: [
          { name: "Aproximación a la unidad de millar utilizando la recta numérica" },
          { name: "Aproximación a la unidad de millar utilizando la tabla de valores" },
          { name: "Aproximación a la centena, observando las decenas" }
        ]
      }
    ]
  },
  {
    number: 2,
    name: "Suma y resta de números hasta de cuatro cifras",
    lessons: [
      {
        number: 4,
        name: "Suma vertical sin llevar y llevando una vez",
        topics: [
          { name: "Suma vertical sin llevar, con números de hasta cuatro cifras" },
          { name: "Sumas verticales sin llevar" },
          { name: "Suma llevando en la decena o en la centena" },
          { name: "Suma vertical llevando dos veces" }
        ]
      },
      {
        number: 5,
        name: "Sumas complejas llevando varias veces",
        topics: [
          { name: "Sumas llevando dos veces" },
          { name: "Suma vertical llevando tres veces" },
          { name: "Sumas UMCDU + DU y UMCDU + U llevando tres veces" },
          { name: "Sumas con tres sumandos sin llevar" }
        ]
      },
      {
        number: 6,
        name: "Restas verticales sin prestar y prestando una vez",
        topics: [
          { name: "Sumas verticales con tres sumandos, llevando" },
          { name: "Restas verticales sin prestar" },
          { name: "Restas verticales prestando a las centenas o a las unidades de millar" },
          { name: "Restas prestando una vez" }
        ]
      },
      {
        number: 7,
        name: "Restas prestando dos veces",
        topics: [
          { name: "Restas verticales prestando dos veces" },
          { name: "Restas UMCDU - UMCDU prestando dos veces" },
          { name: "Restas UMCDU - CDU y UMCDU - DU prestando dos veces" }
        ]
      },
      {
        number: 8,
        name: "Restas prestando tres veces y en cadena",
        topics: [
          { name: "Restas verticales prestando tres veces" },
          { name: "Restas UMCDU - UMCDU prestando tres veces, y UMCDU - DU" },
          { name: "Restas en cadena" }
        ]
      }
    ]
  },
  {
    number: 3,
    name: "Ángulos, líneas, círculo y esfera",
    lessons: [
      {
        number: 9,
        name: "Ángulos y Rectas",
        topics: [
          { name: "Medición de ángulos rectos" },
          { name: "Rectas perpendiculares" },
          { name: "Rectas paralelas" },
          { name: "Trazo de rectas paralelas" }
        ]
      },
      {
        number: 10,
        name: "El Círculo y la Esfera",
        topics: [
          { name: "El círculo" },
          { name: "Radio y diámetro del círculo y de la esfera" },
          { name: "Comparar dos longitudes" }
        ]
      }
    ]
  },
  {
    number: 4,
    name: "Multiplicación",
    lessons: [
      {
        number: 11,
        name: "Multiplicación de decenas, centenas y millares",
        topics: [
          { name: "Multiplicación descomponiendo el multiplicando" },
          { name: "Multiplicaciones de 10 y 100 por un número de una cifra" },
          { name: "Multiplicaciones de 1,000 por un número de una cifra" },
          { name: "Multiplicación de decenas y centenas por un número de una cifra" }
        ]
      },
      {
        number: 12,
        name: "Multiplicación de dos o tres cifras sin llevar",
        topics: [
          { name: "Multiplicación de unidades de millar" },
          { name: "Decenas completas por unidades, con resultado mayor que 100" },
          { name: "Multiplicaciones de centenas por unidades, con resultados mayores que 1,000" },
          { name: "Multiplicaciones verticales, sin llevar" }
        ]
      },
      {
        number: 13,
        name: "Multiplicaciones verticales llevando",
        topics: [
          { name: "Multiplicaciones verticales sin llevar y llevando" },
          { name: "Multiplicaciones verticales, llevando a las centenas" },
          { name: "Multiplicaciones verticales, llevando dos veces" },
          { name: "Multiplicaciones verticales de números de tres cifras por una cifra, sin llevar" }
        ]
      },
      {
        number: 14,
        name: "Multiplicaciones complejas llevando dos o tres veces",
        topics: [
          { name: "Multiplicaciones verticales de números de tres cifras por una cifra, llevando una vez" },
          { name: "Multiplicaciones verticales CDU x U, llevando dos veces en el proceso U x U o D x U" },
          { name: "Multiplicaciones verticales llevando dos veces en los procesos" },
          { name: "Multiplicaciones verticales llevando tres veces" }
        ]
      }
    ]
  },
  {
    number: 5,
    name: "Figuras planas y cuerpos geométricos",
    lessons: [
      {
        number: 15,
        name: "Triángulos",
        topics: [
          { name: "Triángulos según sus lados" },
          { name: "Trazo de triángulos equiláteros con regla y compás" },
          { name: "Trazo de triángulos isósceles y escalenos con regla y compás" },
          { name: "Asociación de triángulos según la cantidad de ángulos iguales" }
        ]
      },
      {
        number: 16,
        name: "Cuadriláteros y Perímetros",
        topics: [
          { name: "Características de los cuadrados y los rectángulos" },
          { name: "Trazo de rectángulos y cuadrados con regla y escuadra" },
          { name: "Perímetro de los triángulos" }
        ]
      },
      {
        number: 17,
        name: "Prismas y Cubos",
        topics: [
          { name: "Perímetro de rectángulos y cuadrados" },
          { name: "Prismas rectangulares y cubos" },
          { name: "Características del prisma rectangular y del cubo" }
        ]
      }
    ]
  },
  {
    number: 6,
    name: "División y comparación",
    lessons: [
      {
        number: 18,
        name: "Conceptos de División",
        topics: [
          { name: "Calcular el multiplicando o el multiplicador" },
          { name: "División: reparto y agrupación" },
          { name: "División horizontal: U ÷ U y DU ÷ U" },
          { name: "Problemas con divisiones" }
        ]
      },
      {
        number: 19,
        name: "Divisiones inexactas",
        topics: [
          { name: "Divisiones inexactas" },
          { name: "Comprobando divisiones" },
          { name: "Divisiones de DU entre U, con o sin residuo" },
          { name: "Solución de problemas con situaciones de reparto" }
        ]
      },
      {
        number: 20,
        name: "Gráfica de cintas",
        topics: [
          { name: "Gráfica de cintas" },
          { name: "Gráfica de cintas: multiplicación" },
          { name: "Gráfica de cintas: división" },
          { name: "Comparación de cantidades" },
          { name: "Cantidad de veces en el total de una división" }
        ]
      }
    ]
  },
  {
    number: 7,
    name: "Aplicaciones matemáticas (Medidas)",
    lessons: [
      {
        number: 21,
        name: "Longitudes: metro y centímetro",
        topics: [
          { name: "Longitud: el metro y el centímetro" },
          { name: "Conversión de medidas: cm y m" },
          { name: "Suma y resta de longitudes: metros y centímetros" },
          { name: "Noción de distancia" }
        ]
      },
      {
        number: 22,
        name: "Distancias mayores y Capacidad",
        topics: [
          { name: "El kilómetro y su equivalencia con el metro" },
          { name: "Suma y resta en kilómetros y metros" },
          { name: "Conversión de kilómetros a metros" },
          { name: "Medidas de capacidad" }
        ]
      },
      {
        number: 23,
        name: "Peso y Volumen",
        topics: [
          { name: "Conversiones: litros a mililitros, y viceversa" },
          { name: "Conversiones: galones a botellas o tazas, y viceversa" },
          { name: "Medidas de peso: libra y onzas" },
          { name: "Conversiones: libras a onzas y viceversa" }
        ]
      },
      {
        number: 24,
        name: "Medición del tiempo",
        topics: [
          { name: "Duración de un evento" },
          { name: "Suma y resta de períodos transcurridos" },
          { name: "Hora inicial y final de un evento y tiempo transcurrido" },
          { name: "Conversiones: minutos a segundos y viceversa" }
        ]
      }
    ]
  },
  {
    number: 8,
    name: "Fracciones",
    lessons: [
      {
        number: 25,
        name: "Conceptos de fracciones",
        topics: [
          { name: "Fracciones en longitudes y capacidades" },
          { name: "Numerador y denominador" },
          { name: "Fracciones propias" }
        ]
      },
      {
        number: 26,
        name: "Fracciones unitarias y Recta numérica",
        topics: [
          { name: "Cantidad de fracciones unitarias" },
          { name: "Ubicación de fracciones en la recta numérica" },
          { name: "Comparación de fracciones propias en la recta numérica" }
        ]
      }
    ]
  },
  {
    number: 9,
    name: "Monedas y gráfica de barras",
    lessons: [
      {
        number: 27,
        name: "Operaciones con dinero y Estadísticas",
        topics: [
          { name: "Suma de cantidades en centavos" },
          { name: "Suma y resta de cantidades de dinero" },
          { name: "Gráfica de barras: vertical y horizontal" },
          { name: "Gráfica de barras con escala mayor que 1" },
          { name: "Elaboración de gráficas de barras con la escala adecuada" }
        ]
      }
    ]
  },
  {
    number: 10,
    name: "Operaciones combinadas",
    lessons: [
      {
        number: 28,
        name: "Orden de operaciones de base",
        topics: [
          { name: "Suma y resta: jerarquía de operaciones" },
          { name: "Orden en la suma y en la multiplicación" },
          { name: "Operaciones combinadas: resta y multiplicación" }
        ]
      },
      {
        number: 29,
        name: "Leyes y problemas combinados",
        topics: [
          { name: "Combinación y jerarquía de operaciones" },
          { name: "Problemas con operaciones combinadas" },
          { name: "Propiedad conmutativa" }
        ]
      },
      {
        number: 30,
        name: "Propiedades y Cinta distributiva",
        topics: [
          { name: "Propiedades de la suma y la multiplicación" },
          { name: "Gráfica de cintas: resta y multiplicación" },
          { name: "Gráfica de cintas: dividiendo desconocido" }
        ]
      }
    ]
  }
];
