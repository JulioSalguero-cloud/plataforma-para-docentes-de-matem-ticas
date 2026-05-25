export interface BookType {
  id: string;
  title: string;
  subject: "Matemáticas" | "Ciencias";
  grade: "3° Grado" | "4° Grado" | "5° Grado" | "6° Grado" | "7° Grado" | "8° Grado" | "9° Grado";
  type: "Libro de Texto" | "Cuaderno de Ejercicios" | "Guía Metodológica";
  volume?: "Tomo 1" | "Tomo 2" | "Único";
  downloadUrl: string;
  colorTheme: {
    bg: string;
    border: string;
    text: string;
    accent: string;
  };
  description: string;
}

export const OFFICIAL_BOOKS: BookType[] = [
  // 3° Grado Matemáticas (ESMATE)
  {
    id: "esmate-3-lt-t1",
    title: "Libro de Texto - Tomo 1",
    subject: "Matemáticas",
    grade: "3° Grado",
    type: "Libro de Texto",
    volume: "Tomo 1",
    downloadUrl: "https://www.mined.gob.sv/esmate/",
    colorTheme: { bg: "bg-sky-950/40", border: "border-sky-500/30", text: "text-sky-300", accent: "#0ea5e9" },
    description: "Desarrolla el pensamiento lógico con suma, resta y multiplicación básica. Contiene ilustraciones didácticas amigables para niños."
  },
  {
    id: "esmate-3-lt-t2",
    title: "Libro de Texto - Tomo 2",
    subject: "Matemáticas",
    grade: "3° Grado",
    type: "Libro de Texto",
    volume: "Tomo 2",
    downloadUrl: "https://www.mined.gob.sv/esmate/",
    colorTheme: { bg: "bg-sky-950/40", border: "border-sky-500/30", text: "text-sky-300", accent: "#0ea5e9" },
    description: "Introduce la división elemental, fracciones simples, geometría geométrica bidimensional, y resolución de problemas cotidianos."
  },
  {
    id: "esmate-3-ce",
    title: "Cuaderno de Ejercicios",
    subject: "Matemáticas",
    grade: "3° Grado",
    type: "Cuaderno de Ejercicios",
    volume: "Único",
    downloadUrl: "https://www.mined.gob.sv/esmate/",
    colorTheme: { bg: "bg-teal-950/40", border: "border-teal-500/30", text: "text-teal-300", accent: "#14b8a6" },
    description: "Cuaderno de tareas diarias diseñado para la práctica independiente continua alineado con las lecciones escolares diarias."
  },
  {
    id: "esmate-3-gm",
    title: "Guía Metodológica para Docentes",
    subject: "Matemáticas",
    grade: "3° Grado",
    type: "Guía Metodológica",
    volume: "Único",
    downloadUrl: "https://www.mined.gob.sv/esmate/",
    colorTheme: { bg: "bg-indigo-950/40", border: "border-indigo-500/30", text: "text-indigo-300", accent: "#6366f1" },
    description: "Soporte pedagógico oficial para el docente salvadoreño con planes de clase listos para usar minuto a minuto."
  },

  // 4° Grado Matemáticas (ESMATE)
  {
    id: "esmate-4-lt-t1",
    title: "Libro de Texto - Tomo 1",
    subject: "Matemáticas",
    grade: "4° Grado",
    type: "Libro de Texto",
    volume: "Tomo 1",
    downloadUrl: "https://www.mined.gob.sv/esmate/",
    colorTheme: { bg: "bg-red-950/40", border: "border-red-500/30", text: "text-red-300", accent: "#ef4444" },
    description: "Fundamentos de números de hasta seis cifras, multiplicación avanzada, algoritmos de cálculo, y ángulos geométricos."
  },
  {
    id: "esmate-4-lt-t2",
    title: "Libro de Texto - Tomo 2",
    subject: "Matemáticas",
    grade: "4° Grado",
    type: "Libro de Texto",
    volume: "Tomo 2",
    downloadUrl: "https://www.mined.gob.sv/esmate/",
    colorTheme: { bg: "bg-red-950/40", border: "border-red-500/30", text: "text-red-300", accent: "#ef4444" },
    description: "Estudio profundo de números decimales, operaciones mixtas, fracciones equivalentes, y cálculo de áreas de polígonos."
  },
  {
    id: "esmate-4-ce",
    title: "Cuaderno de Ejercicios",
    subject: "Matemáticas",
    grade: "4° Grado",
    type: "Cuaderno de Ejercicios",
    volume: "Único",
    downloadUrl: "https://www.mined.gob.sv/esmate/",
    colorTheme: { bg: "bg-emerald-950/40", border: "border-emerald-500/30", text: "text-emerald-300", accent: "#10b981" },
    description: "Herramienta de andamiaje cognitivo con retos adicionales para reforzar operaciones en casa."
  },

  // 5° Grado Matemáticas (ESMATE)
  {
    id: "esmate-5-lt-t1",
    title: "Libro de Texto - Tomo 1",
    subject: "Matemáticas",
    grade: "5° Grado",
    type: "Libro de Texto",
    volume: "Tomo 1",
    downloadUrl: "https://www.mined.gob.sv/esmate/",
    colorTheme: { bg: "bg-amber-950/40", border: "border-amber-500/30", text: "text-amber-300", accent: "#f59e0b" },
    description: "Divisibilidad, múltiplos, factores, fracciones heterogéneas, y proporcionalidad directa."
  },
  {
    id: "esmate-5-lt-t2",
    title: "Libro de Texto - Tomo 2",
    subject: "Matemáticas",
    grade: "5° Grado",
    type: "Libro de Texto",
    volume: "Tomo 2",
    downloadUrl: "https://www.mined.gob.sv/esmate/",
    colorTheme: { bg: "bg-amber-950/40", border: "border-amber-500/30", text: "text-amber-300", accent: "#f59e0b" },
    description: "Concepto de volumen, promedio aritmético, porcentaje, geometría tridimensional, y estadísticas descriptivas."
  },
  {
    id: "esmate-5-ce",
    title: "Cuaderno de Ejercicios",
    subject: "Matemáticas",
    grade: "5° Grado",
    type: "Cuaderno de Ejercicios",
    volume: "Único",
    downloadUrl: "https://www.mined.gob.sv/esmate/",
    colorTheme: { bg: "bg-lime-950/40", border: "border-lime-500/30", text: "text-lime-300", accent: "#84cc16" },
    description: "Plan de reforzamiento autoguiado para afianzar conceptos de porcentajes y promedios."
  },

  // 6° Grado Matemáticas (ESMATE)
  {
    id: "esmate-6-lt-t1",
    title: "Libro de Texto - Tomo 1",
    subject: "Matemáticas",
    grade: "6° Grado",
    type: "Libro de Texto",
    volume: "Tomo 1",
    downloadUrl: "https://www.mined.gob.sv/esmate/",
    colorTheme: { bg: "bg-emerald-950/40", border: "border-emerald-500/30", text: "text-emerald-300", accent: "#10b981" },
    description: "Cálculos matemáticos complejos con fracciones y decimales, razones aritméticas, y proporcionalidad inversa."
  },
  {
    id: "esmate-6-lt-t2",
    title: "Libro de Texto - Tomo 2",
    subject: "Matemáticas",
    grade: "6° Grado",
    type: "Libro de Texto",
    volume: "Tomo 2",
    downloadUrl: "https://www.mined.gob.sv/esmate/",
    colorTheme: { bg: "bg-emerald-950/40", border: "border-emerald-500/30", text: "text-emerald-300", accent: "#10b981" },
    description: "Estudio de la longitud de la circunferencia, área del círculo, análisis de conjuntos, y simetrías."
  },
  {
    id: "esmate-6-ce",
    title: "Cuaderno de Ejercicios",
    subject: "Matemáticas",
    grade: "6° Grado",
    type: "Cuaderno de Ejercicios",
    volume: "Único",
    downloadUrl: "https://www.mined.gob.sv/esmate/",
    colorTheme: { bg: "bg-teal-950/40", border: "border-teal-500/30", text: "text-teal-300", accent: "#14b8a6" },
    description: "Secuencia didáctica diaria de ejercicios prácticos para consolidar la transición a tercer ciclo."
  },

  // 7° Grado Matemáticas (ESMATE)
  {
    id: "esmate-7-lt",
    title: "Libro de Texto Oficial",
    subject: "Matemáticas",
    grade: "7° Grado",
    type: "Libro de Texto",
    volume: "Único",
    downloadUrl: "https://www.mined.gob.sv/esmate/",
    colorTheme: { bg: "bg-purple-950/40", border: "border-purple-500/30", text: "text-purple-300", accent: "#a855f7" },
    description: "Transición fundamental al álgebra. Números positivos y negativos, variables algebraicas, ecuaciones lineales simples, y proporcionalidad."
  },
  {
    id: "esmate-7-ce",
    title: "Cuaderno de Ejercicios",
    subject: "Matemáticas",
    grade: "7° Grado",
    type: "Cuaderno de Ejercicios",
    volume: "Único",
    downloadUrl: "https://www.mined.gob.sv/esmate/",
    colorTheme: { bg: "bg-violet-950/40", border: "border-violet-500/30", text: "text-violet-300", accent: "#8b5cf6" },
    description: "Ejercicios paso a paso de ecuaciones lineales, despeje matemático, gráficas y escalas de proporcionalidad lineal."
  },
  {
    id: "esmate-7-gm",
    title: "Guía Metodológica Docente",
    subject: "Matemáticas",
    grade: "7° Grado",
    type: "Guía Metodológica",
    volume: "Único",
    downloadUrl: "https://www.mined.gob.sv/esmate/",
    colorTheme: { bg: "bg-indigo-950/40", border: "border-indigo-500/30", text: "text-indigo-300", accent: "#6366f1" },
    description: "Guía pedagógica completa de planificación diaria, respuestas de cuadernos escolares, técnicas didácticas de apoyo."
  },

  // 8° Grado Matemáticas (ESMATE)
  {
    id: "esmate-8-lt",
    title: "Libro de Texto Oficial",
    subject: "Matemáticas",
    grade: "8° Grado",
    type: "Libro de Texto",
    volume: "Único",
    downloadUrl: "https://www.mined.gob.sv/esmate/",
    colorTheme: { bg: "bg-fuchsia-950/40", border: "border-fuchsia-500/30", text: "text-fuchsia-300", accent: "#d946ef" },
    description: "Operaciones con polinomios, sistemas de ecuaciones lineales de dos incógnitas, función lineal analítica, teoremas de triángulos."
  },
  {
    id: "esmate-8-ce",
    title: "Cuaderno de Ejercicios",
    subject: "Matemáticas",
    grade: "8° Grado",
    type: "Cuaderno de Ejercicios",
    volume: "Único",
    downloadUrl: "https://www.mined.gob.sv/esmate/",
    colorTheme: { bg: "bg-rose-950/40", border: "border-rose-500/30", text: "text-rose-300", accent: "#f43f5e" },
    description: "Prácticas intensivas de sistemas de ecuaciones y gráficas lineales con enfoque interpretativo."
  },

  // 9° Grado Matemáticas (ESMATE)
  {
    id: "esmate-9-lt",
    title: "Libro de Texto Oficial",
    subject: "Matemáticas",
    grade: "9° Grado",
    type: "Libro de Texto",
    volume: "Único",
    downloadUrl: "https://www.mined.gob.sv/esmate/",
    colorTheme: { bg: "bg-blue-950/40", border: "border-blue-500/30", text: "text-blue-300", accent: "#3b82f6" },
    description: "Ecuaciones cuadráticas completas, propiedades de semejanzas de triángulos, teorema de Pitágoras analítico, y variables estadísticas."
  },
  {
    id: "esmate-9-ce",
    title: "Cuaderno de Ejercicios",
    subject: "Matemáticas",
    grade: "9° Grado",
    type: "Cuaderno de Ejercicios",
    volume: "Único",
    downloadUrl: "https://www.mined.gob.sv/esmate/",
    colorTheme: { bg: "bg-sky-950/40", border: "border-sky-500/30", text: "text-sky-300", accent: "#0ea5e9" },
    description: "Ejertarios estructurados para preparar el examen de transición de noveno grado a educación media."
  },

  // 8° Grado Ciencia y Tecnología (MINED)
  {
    id: "ciencias-8-lt",
    title: "Libro de Texto - Ciencia y Tecnología",
    subject: "Ciencias",
    grade: "8° Grado",
    type: "Libro de Texto",
    volume: "Único",
    downloadUrl: "https://www.mined.gob.sv/materiales-de-ciencia-y-tecnologia-tercer-ciclo/",
    colorTheme: { bg: "bg-emerald-950/40", border: "border-emerald-500/30", text: "text-emerald-300", accent: "#10b981" },
    description: "Estructura atómica, enlaces químicos, mecánica de ondas, genética, herencia molecular, ecología sistémica."
  },
  {
    id: "ciencias-8-ce",
    title: "Cuaderno de Trabajo Científico",
    subject: "Ciencias",
    grade: "8° Grado",
    type: "Cuaderno de Ejercicios",
    volume: "Único",
    downloadUrl: "https://www.mined.gob.sv/materiales-de-ciencia-y-tecnologia-tercer-ciclo/",
    colorTheme: { bg: "bg-green-950/40", border: "border-green-500/30", text: "text-green-300", accent: "#22c55e" },
    description: "Guía de experimentos de laboratorio escolares, observaciones de campo y preguntas de autoevaluación experimental."
  },
  {
    id: "ciencias-8-gm",
    title: "Guía Metodológica Temática Docente",
    subject: "Ciencias",
    grade: "8° Grado",
    type: "Guía Metodológica",
    volume: "Único",
    downloadUrl: "https://www.mined.gob.sv/materiales-de-ciencia-y-tecnologia-tercer-ciclo/",
    colorTheme: { bg: "bg-teal-950/40", border: "border-teal-500/30", text: "text-teal-300", accent: "#14b8a6" },
    description: "Guía instrumental docente con orientaciones para asimilar con éxito el planteamiento basado en indagación."
  },

  // 9° Grado Ciencia y Tecnología (MINED)
  {
    id: "ciencias-9-lt",
    title: "Libro de Texto - Ciencia y Tecnología",
    subject: "Ciencias",
    grade: "9° Grado",
    type: "Libro de Texto",
    volume: "Único",
    downloadUrl: "https://www.mined.gob.sv/materiales-de-ciencia-y-tecnologia-tercer-ciclo/",
    colorTheme: { bg: "bg-emerald-950/40", border: "border-emerald-500/30", text: "text-emerald-300", accent: "#10b981" },
    description: "Comprensión integral de mecánica de fluidos, equilibrio químico, oceanografía física, geología y fuerzas electromagnéticas."
  },
  {
    id: "ciencias-9-ce",
    title: "Cuaderno de Trabajo Práctico",
    subject: "Ciencias",
    grade: "9° Grado",
    type: "Cuaderno de Ejercicios",
    volume: "Único",
    downloadUrl: "https://www.mined.gob.sv/materiales-de-ciencia-y-tecnologia-tercer-ciclo/",
    colorTheme: { bg: "bg-green-950/40", border: "border-green-500/30", text: "text-green-300", accent: "#22c55e" },
    description: "Cuaderno para documentar observaciones experimentales sobre hidráulica, reacciones ácidas y flujos térmicos."
  },
  {
    id: "ciencias-9-gm",
    title: "Guía Metodológica para Docentes",
    subject: "Ciencias",
    grade: "9° Grado",
    type: "Guía Metodológica",
    volume: "Único",
    downloadUrl: "https://www.mined.gob.sv/materiales-de-ciencia-y-tecnologia-tercer-ciclo/",
    colorTheme: { bg: "bg-indigo-950/40", border: "border-indigo-500/30", text: "text-indigo-300", accent: "#6366f1" },
    description: "Estrategias de enseñanza científica, criterios de evaluación formativa y rúbricas de proyectos de fin de periodo."
  }
];
