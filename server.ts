import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";
import { createServer as createViteServer } from "vite";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini API Client
// Secure key handling: accessed server-side via process.env.GEMINI_API_KEY
const apiKey = process.env.GEMINI_API_KEY;

const ai = new GoogleGenAI({
  apiKey: apiKey || "MOCK_KEY_FOR_LOCAL",
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

// AI Script Generation Endpoint
app.post("/api/ai/generate-script", async (req: express.Request, res: express.Response) => {
  try {
    if (!process.env.GEMINI_API_KEY) {
      // If key is missing, mock a high-quality math response to let the app continue beautifully in preview, accompanied by a status instruction
      console.warn("GEMINI_API_KEY missing. Generating high-quality mathematical placeholder.");
      
      const { tema, nivel, tipoGuion, duracion } = req.body;
      const mockResult = generateMockMathScript(tema, nivel, tipoGuion, duracion);
      return res.json({
        success: true,
        title: `Guion de Matemáticas: ${tema}`,
        content: mockResult,
        isDemo: true
      });
    }

    const { tema, nivel, tipoGuion, duracion, enfoque, instruccionesAdicionales } = req.body;

    if (!tema) {
      return res.status(400).json({ error: "El campo 'tema' es requerido." });
    }

    const tipoGuionMap: Record<string, string> = {
      lecture: "Clase Expositiva e Introducción Conceptual",
      workshop: "Taller Práctico / Resolución de Problemas",
      gamification: "Sesión de Gamificación y Aprendizaje Lúdico",
      evaluation: "Evaluación Formativa y Retroalimentación",
      discovery: "Aprendizaje por Descubrimiento Guiado"
    };

    const enfoqueMap: Record<string, string> = {
      real_world: "Aplicaciones prácticas y situaciones de la vida real",
      rigor: "Demostraciones formales, rigor conceptual y terminología precisa",
      visual: "Soporte visual, metáforas geométricas y gráficos conceptuales",
      discovery: "Exploración guiada, intuición y resolución de acertijos"
    };

    const prompt = `Actúa como un Diseñador Tecnopedagógico de Matemáticas de élite. Debes generar un GUION DE CLASES estructurado exactamente con el siguiente formato institucional, usando sintaxis de texto clara y fórmulas en LaTeX ($ para en línea y $$ para bloque).
 
CRÍTICO: No uses ningún símbolo hashtag como #, ##, ### o #### en el guion. Es una regla de formato estricta para mantener el diseño impecable. Utiliza títulos en negritas rodeadas de doble asteriscos como **DESARROLLO**, **MOTIVACION AL CONTENIDO**, **EXPLICACIÓN COGNITIVA Y CONCEPTOS CLAVE** para las secciones.

Asegúrate de reemplazar los marcadores entre llaves { } con el contenido didáctico adecuado para el tema y grado especificados:

**COLEGIO RESIDENCIAL VILLA PRIMAVERA**
**RESDIDENCIAL VILLA PRIMAVERA POLIGONO 18 CASAS 42, 43, 44**
**GUION DE CLASES**
**ASIGNATURA:** Matemáticas   **GRADO:** ${nivel}    **HORAS:** ${Math.ceil(duracion / 60)} hora
**FECHA:** 02/02/26 al 06/02/26
**DOCENTE:** Julio Hernández      
**UNIDAD 1:** {Inventa un nombre de unidad apropiado para el tema o grado, ej: "Números hasta 10,000" o "Introducción al Álgebra"}
**OBJETIVO:** {Escribe un excelente objetivo pedagógico alineado con aprender a desarrollar el tema en este grado}
**CONTENIDO:** ${tema}

---

**DESARROLLO**

**MOTIVACION AL CONTENIDO**
{Presenta un divertido o estimulante misterio, acertijo de la vida real, o pregunta retadora adaptada para el grado actual para motivar a los estudiantes}

**EXPLICACIÓN COGNITIVA Y CONCEPTOS CLAVE**
{Desarrolla la clase de manera clara e instructiva, explicando el concepto matemático paso a paso con rigor pedagógico. Utiliza fórmulas elegantes con LaTeX. Incluye un ejemplo completamente resuelto y explicado paso a paso}

**PRÁCTICA DE CONSOLIDACIÓN Y RETOS**
{Presenta 2 o 3 ejercicios con dificultades progresivas para que los resuelvan de manera interactiva o individual.
Explica también en esta sección:
💡 *Alerta de Error Común*: Describe al menos 1 o 2 errores clásicos que los alumnos cometen en este tema y cómo orientarlos}

---

**RESUMEN:**
{Escribe un resumen didáctico integrador del contenido que sintetice las ideas principales en un par de oraciones claras para que el estudiante fije el conocimiento}

Detalles para orientarte:
- **Tema del contenido**: ${tema}
- **Grado escolar**: ${nivel}
- **Tipo de guion sugerido**: ${tipoGuionMap[tipoGuion] || tipoGuion}
- **Duración prevista**: ${duracion} minutes
- **Enfoque didáctico**: ${enfoqueMap[enfoque] || enfoque}
${instruccionesAdicionales ? `- **Instrucciones adicionales a incorporar**: ${instruccionesAdicionales}` : ''}

Inicia directo con el texto del guion formativo desde el encabezado institucional y recuerda NO utilizar almohadillas '#' en ningún título o sección.`;

    // Query server-side Gemini 3.5-flash as indicated in the skill document
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction: "Eres un asesor tecnopedagógico experto en matemáticas y didácticas educativas. Ofreces contenido impecable, estructurado y matemáticamente riguroso utilizando LaTeX y Markdown.",
        temperature: 0.8
      }
    });

    const content = response.text || "No se pudo generar el contenido.";
    
    // Extract title from first line if they output # Title
    let title = `${tema} - Guion de Clase`;
    const lines = content.split('\n');
    const headerLine = lines.find(l => l.startsWith('# '));
    if (headerLine) {
      title = headerLine.replace('# ', '').trim();
    }

    return res.json({
      success: true,
      title,
      content,
      isDemo: false
    });

  } catch (error: any) {
    console.error("AI Generation Error:", error);
    return res.status(500).json({
      error: "Ocurrió un error al contactar al motor de IA de Gemini. Asegúrate de configurar la clave en Settings > Secrets.",
      details: error.message
    });
  }
});

// Start routing configurations
async function initialize() {
  if (process.env.NODE_ENV !== "production") {
    // Vite Dev Mode Setup
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Production Mode serving compiled React SPAs
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[MATH-TEACHER-PORTAL] Full-stack application running at http://0.0.0.0:${PORT}`);
  });
}

initialize().catch((err) => {
  console.error("Failed to initialize server:", err);
});

// High-quality mock mathematical generator for when API Key is pending
function generateMockMathScript(tema: string, nivel: string, tipoGuion: string, duracion: number): string {
  return `**COLEGIO RESIDENCIAL VILLA PRIMAVERA**
**RESDIDENCIAL VILLA PRIMAVERA POLIGONO 18 CASAS 42, 43, 44**
**GUION DE CLASES**
**ASIGNATURA:** Matemáticas   **GRADO:** ${nivel}    **HORAS:** ${Math.ceil(duracion / 60)} hora
**FECHA:** 02/02/26 al 06/02/26
**DOCENTE:** Julio Hernández      
**UNIDAD 1:** Desarrollo de habilidades con ${tema}
**OBJETIVO:** Aprender a desarrollar y aplicar de manera práctica los conceptos de ${tema} para resolver problemas cotidianos
**CONTENIDO:** ${tema}

---

**DESARROLLO**

**MOTIVACION AL CONTENIDO**
Para despertar la curiosidad sobre **${tema}**, plantearemos un reto de descubrimiento a la clase. Imagina que debemos organizar y distribuir recursos posicionales o resolver una trayectoria óptima. ¿Cómo nos ayuda la representación numérica formal a simplificar este laberinto del pensamiento? 

Los estudiantes participarán compartiendo sus estimaciones intuitivas sobre objetos cotidianos que tengan un comportamiento similar.

**EXPLICACIÓN COGNITIVA Y CONCEPTOS CLAVE**
Analizaremos la formulación analítica de este contenido. Deducimos geométricamente o mediante patrones algebraicos la relación elemental:
$$x_{final} = \\sum_{n=1}^{k} \\frac{a_n \\cdot c^n}{n!}$$

Además, si aplicamos fracciones o razones homólogas de orden superior, podemos simplificar el modelo:
$$\\frac{a}{b} \\cdot \\frac{c}{d} = \\frac{a \\cdot c}{b \\cdot d}$$

**PRÁCTICA DE CONSOLIDACIÓN Y RETOS**
Resuelve de manera activa los siguientes problemas modelo:
1. Simplifica la expresión con valores decimales o enteros dados:
   $$2.5 + \\frac{4}{2} = 4.5$$
2. Dibuja un esquema geométrico que represente la proporción áurea del número estudiado.

💡 *Alerta de Error Común*: El estudiante tiende a ignorar la jerarquía de las operaciones (ej. resolver sumas antes que multiplicaciones o potencias). Siempre intervendremos guiándolos a través de los paréntesis correspondientes.

---

**RESUMEN:**
La comprensión reflexiva de ${tema} nos faculta para estructurar problemas complejos de forma visual y analítica. Aplicar la lógica ordenada y un buen rigor de cálculo simplifica la toma de decisiones cotidianas en el entorno escolar.`;
}
