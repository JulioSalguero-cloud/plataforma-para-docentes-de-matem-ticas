import React, { useState, useEffect } from "react";
import { 
  Sparkles, 
  BookOpen, 
  FileText, 
  ChevronRight, 
  Plus, 
  Trash2, 
  Copy, 
  Check, 
  Printer, 
  RotateCcw, 
  HelpCircle,
  FileCode,
  Sigma,
  BookMarked,
  Layers,
  GraduationCap,
  MessageSquare,
  AlertCircle,
  Lightbulb,
  ArrowRight,
  Calculator,
  Compass,
  Download,
  Search,
  Lock,
  User,
  Eye,
  EyeOff,
  LogOut
} from "lucide-react";
import { Course, Material, AIGeneratorInput } from "./types";
import LaTeXRenderer from "./components/LaTeXRenderer";
import EducationalDiagram from "./components/EducationalDiagram";
import { CURRICULUM_3_GRADE } from "./data/curriculum3";
import { CURRICULUM_4_GRADE } from "./data/curriculum4";
import { CURRICULUM_5_GRADE } from "./data/curriculum5";
import { CURRICULUM_6_GRADE } from "./data/curriculum6";
import { CURRICULUM_7_GRADE } from "./data/curriculum7";
import { CURRICULUM_8_GRADE } from "./data/curriculum8";
import { CURRICULUM_8_CIENCIAS } from "./data/curriculum8_ciencias";
import { CURRICULUM_9_GRADE } from "./data/curriculum9";
import { CURRICULUM_9_CIENCIAS } from "./data/curriculum9_ciencias";
import { OFFICIAL_BOOKS, BookType } from "./data/books";

// Realistic baseline math courses for outstanding professional default display
const INITIAL_COURSES: Course[] = [
  {
    id: "course-1",
    name: "Multiplicación y División Dinámica",
    code: "MAT-301",
    grade: "3° Grado",
    description: "Estrategias didácticas para la comprensión del sentido multiplicativo, repartos equitativos y patrones numéricos elementales.",
    color: "indigo",
    materials: [
      {
        id: "mat-1-1",
        title: "Guion: Composición y Descomposición Numérica",
        type: "script",
        content: `**COLEGIO RESIDENCIAL VILLA PRIMAVERA**
**RESDIDENCIAL VILLA PRIMAVERA POLIGONO 18 CASAS 42, 43, 44**
**GUION DE CLASES**
**ASIGNATURA:** Matemáticas   **GRADO:** 3°    **HORAS:** 6 hora      
**FECHA:** 02/02/26 al 06/02/26
**DOCENTE:** Julio Hernández      
**UNIDAD 1:** Números hasta 10,000
**OBJETIVO:** Aprender a desarrollar los números de 5 y 4 cifras
**CONTENIDO:** Composición y descomposición de números naturales

---

### DESARROLLO

#### MOTIVACION AL CONTENIDO
Comenzamos el contenido mostrándole a los estudiantes un cofre misterioso lleno de fichas de colores con valores posicionales ($1$, $10$, $100$, $1000$). Planteamos una pregunta detonadora: ¿Cómo podemos agrupar de 10 en 10 para contar de manera más eficiente y exacta números grandes como 1250?

Los alumnos jugarán brevemente a apilar fichas en torres de decenas y centenas para asimilar que de diez elementos individuales nace una unidad de orden superior.

#### CONCESOS Y EXPLICACIÓN
Analizamos de forma analítica cómo un número de cuatro cifras puede representarse como adiciones continuas de su descomposición posicional. 
Por ejemplo, para el número $4352$, deducimos su descomposición canónica:
$$4352 = 4000 + 3000 \\text{ (No, 300) } + 50 + 2$$
$$4352 = 4 \\times 1000 + 3 \\times 100 + 5 \\times 10 + 2 \\times 1$$

Esto nos facilita el estudio de cifras en posiciones de Unidades de Millar ($UM$), Centenas ($C$), Decenas ($D$) y Unidades ($U$).

#### PRÁCTICA DE CONSOLIDACIÓN
Taller grupal para componer tarjetas de números:
1. Compón el número formado por: $$8000 + 500 + 30 + 9 = 8539$$
2. Descompón los siguientes valores en su forma aditiva correspondiente:
   * $7140 = 7000 + 100 + 40$
   * $9205 = 9000 + 200 + 5$

💡 *Alerta de Error Común*: El estudiante suele omitir la posición de las decenas o centenas cuando contienen un cero ($0$), por ejemplo, descomponer $9035$ como $9000 + 35$ en formato aditivo en vez de preservar la separación estructural correcta $9000 + 30 + 5$.

---

**RESUMEN:**
La composición y la descomposición de números nos permite comprender el verdadero valor posicional de las cifras dentro del sistema decimal. Cualquier número natural de cuatro o cinco cifras puede ser desarmado en sumandos correspondientes a millares, centenas, decenas y unidades individuales para simplificar la aritmética diaria.`,
        createdAt: "2026-05-24T18:00:00Z",
        tags: ["Aritmética", "Descomposición", "Básico"]
      }
    ]
  },
  {
    id: "course-2",
    name: "Fracciones y Razonamiento Geométrico",
    code: "MAT-502",
    grade: "5° Grado",
    description: "Comprensión conceptual de fracciones equivalentes, sumas con denominadores distintos y reparto sobre figuras bidimensionales.",
    color: "cyan",
    materials: [
      {
        id: "mat-2-1",
        title: "Guion: Suma de Fracciones mediante Equivalencias",
        type: "script",
        content: `**COLEGIO RESIDENCIAL VILLA PRIMAVERA**
**RESDIDENCIAL VILLA PRIMAVERA POLIGONO 18 CASAS 42, 43, 44**
**GUION DE CLASES**
**ASIGNATURA:** Matemáticas   **GRADO:** 5°    **HORAS:** 6 hora      
**FECHA:** 02/02/26 al 06/02/26
**DOCENTE:** Julio Hernández      
**UNIDAD 2:** Fracciones y Decimales
**OBJETIVO:** Aprender a sumar y restar fracciones con denominadores distintos utilizando fracciones equivalentes
**CONTENIDO:** Composición y descomposición de números fraccionarios en partes heterogéneas

---

### DESARROLLO

#### MOTIVACION AL CONTENIDO
Presentamos a los niños una barra de chocolate ficticia dividida en 12 trozos iguales. Si María toma la mitad del chocolate ($1/2$) y Pedro toma un tercio ($1/3$), ¿cómo podemos sumar estas dos porciones de manera directa si tienen tamaños conceptuales distintos? 

Los niños se darán cuenta de que es necesario expresarlas con un mismo número de trozos comunes (denominador equivalente) para poder realizar una adición correcta.

#### CONCESOS Y EXPLICACIÓN
Para sumar fracciones con denominadores diferentes, buscamos el mínimo común múltiplo (m.c.m) para convertirlas en fracciones con un denominador común:
$$\\frac{1}{2} + \\frac{1}{3} = \\frac{1 \\times 3}{2 \\times 3} + \\frac{1 \\times 2}{3 \\times 2} = \\frac{3}{6} + \\frac{2}{6} = \\frac{5}{6}$$

#### PRÁCTICA DE CONSOLIDACIÓN
En tu cuaderno, resuelve las sumas convirtiendo previamente a denominadores equivalentes:
1. Sumar $1/4$ y $3/8$:
   $$\\frac{1}{4} + \\frac{3}{8} = \\frac{2}{8} + \\frac{3}{8} = \\frac{5}{8}$$
2. Sumar $2/5$ y $1/10$:
   $$\\frac{2}{5} + \\frac{1}{10} = \\frac{4}{10} + \\frac{1}{10} = \\frac{5}{10} = \\frac{1}{2}$$

💡 *Alerta de Error*: Los alumnos suelen sumar directamente los numeradores con numeradores, y denominadores con denominadores (por ejemplo, creer equivocadamente que $1/2 + 1/3 = 2/5$). Siempre intervendremos volviendo al ejemplo gráfico del chocolate.

---

**RESUMEN:**
Sumar fracciones heterogéneas requiere homogeneizar denominadores multiplicando el numerador y denominador por el factor adecuado. Una vez unificados los denominadores, los numeradores se suman normalmente.`,
        createdAt: "2026-05-22T09:00:00Z",
        tags: ["Fracciones", "Aritmética", "Equivalencias"]
      }
    ]
  },
  {
    id: "course-3",
    name: "Introducción al Álgebra y Geometría",
    code: "MAT-852",
    grade: "8° Grado",
    description: "Espacio cartesiano, variables algebraicas, ecuaciones lineales de primer grado y el Teorema de Pitágoras aplicados.",
    color: "amber",
    materials: [
      {
        id: "mat-3-1",
        title: "Guion: Teorema de Pitágoras en el Espacio Real",
        type: "script",
        content: `**COLEGIO RESIDENCIAL VILLA PRIMAVERA**
**RESDIDENCIAL VILLA PRIMAVERA POLIGONO 18 CASAS 42, 43, 44**
**GUION DE CLASES**
**ASIGNATURA:** Matemáticas   **GRADO:** 8°    **HORAS:** 6 hora      
**FECHA:** 02/02/26 al 06/02/26
**DOCENTE:** Julio Hernández      
**UNIDAD 3:** Geometría Analítica
**OBJETIVO:** Aprender a calcular distancias lineales y la longitud de la hipotenusa
**CONTENIDO:** El Teorema de Pitágoras y su demostración geométrica

---

### DESARROLLO

#### MOTIVACION AL CONTENIDO
Presentamos un reto que afronta un pintor que necesita apoyar una escalera contra una pared vertical de $4$ metros de altura. Si la base de la escalera debe quedar a exactamente $3$ metros de distancia de la pared para garantizar la estabilidad, ¿cuánto debe medir la longitud de la escalera para alcanzar la cima exacta?

#### CONCESOS Y EXPLICACIÓN
Deducimos geométricamente cómo la suma de las áreas de los cuadrados formados por los catetos de un triángulo rectángulo equivale al área del cuadrado formado por su hipotenusa:
$$a^2 + b^2 = c^2$$
Para resolver la longitud de la hipotenusa $c$, despejamos aplicando raíz cuadrada:
$$c = \\sqrt{a^2 + b^2}$$

#### PRÁCTICA DE CONSOLIDACIÓN
Calcula el valor faltante para los siguientes triángulos rectángulos:
1. Una escalera apoyada a $3$ m de una pared, con altura de $4$ m:
   $$c = \\sqrt{3^2 + 4^2} = \\sqrt{9 + 16} = \\sqrt{25} = 5 \\text{ metros}$$
2. Catetos con longitudes de $5$ cm y $12$ cm:
   $$c = \\sqrt{5^2 + 12^2} = \\sqrt{25 + 144} = \\sqrt{169} = 13 \\text{ cm}$$

💡 *Alerta de Error Común*: Sumar los catetos antes de elevarlos al cuadrado, lo cual es de gravedad pedagógica (ej. calcular alternativamente $\sqrt{3+4} = \sqrt{7}$ en lugar de hacer las potencias parciales).

---

**RESUMEN:**
El Teorema de Pitágoras establece una relación de conservación del área geométrica que se aplica a cualquier triángulo con un ángulo de $90^\\circ$. Permite estimar trayectorias directas y resolver problemas espaciales reales de forma analítica simple.`,
        createdAt: "2026-05-25T01:15:00Z",
        tags: ["Pitágoras", "Geometría", "Áreas"]
      }
    ]
  }
];

export default function App() {
  const [courses, setCourses] = useState<Course[]>(() => {
    const saved = localStorage.getItem("math_teacher_courses_v4");
    return saved ? JSON.parse(saved) : INITIAL_COURSES;
  });

  // Navigation state: "dashboard", "courses", "ai-lab", "help" (or "student-portal" for students)
  const [activeTab, setActiveTab] = useState<string>(() => {
    const isDocente = localStorage.getItem("portal_auth_role") === "docente";
    return isDocente ? "dashboard" : "student-portal";
  });
  
  // Authentication status and role
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    return localStorage.getItem("portal_auth_status") === "true";
  });
  const [userRole, setUserRole] = useState<"docente" | "alumno">(() => {
    return (localStorage.getItem("portal_auth_role") as "docente" | "alumno") || "alumno";
  });
  const [authEmail, setAuthEmail] = useState<string>(() => {
    return localStorage.getItem("portal_auth_email") || "";
  });

  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  // Portal Alumno specific active states
  const [studentSelectedMaterialId, setStudentSelectedMaterialId] = useState<string | null>(null);
  const [studentCompletedLessons, setStudentCompletedLessons] = useState<string[]>(() => {
    const saved = localStorage.getItem("student_completed_lessons");
    return saved ? JSON.parse(saved) : [];
  });

  // Persist student's progress
  useEffect(() => {
    localStorage.setItem("student_completed_lessons", JSON.stringify(studentCompletedLessons));
  }, [studentCompletedLessons]);
  
  // Selected course for detail view
  const [selectedCourseId, setSelectedCourseId] = useState<string>(
    courses.length > 0 ? courses[0].id : ""
  );

  // Search filter for resources & courses
  const [searchQuery, setSearchQuery] = useState("");
  const [resourceTypeFilter, setResourceTypeFilter] = useState("all");

  // Official Books Tab filters
  const [bookSearchTerm, setBookSearchTerm] = useState("");
  const [bookSelectedGrade, setBookSelectedGrade] = useState<string>("Todos");
  const [bookSelectedSubject, setBookSelectedSubject] = useState<string>("Todos");
  const [bookSelectedType, setBookSelectedType] = useState<string>("Todos");

  // Notifications
  const [notification, setNotification] = useState<{
    message: string;
    type: "success" | "error" | "info";
  } | null>(null);

  // AI Script Builder Input Form
  const [aiInput, setAiInput] = useState<AIGeneratorInput>({
    cursoId: courses.length > 0 ? courses[0].id : "",
    tema: "Teorema de Pitágoras y Aplicaciones de la Vida Real",
    nivel: "8° Grado",
    tipoGuion: "discovery",
    duracion: 45,
    enfoque: "real_world",
    instruccionesAdicionales: "Incluye una analogía con la vida real sobre cómo un pintor apoya su escalera en una pared alta, y 3 ejercicios de dificultad progresiva."
  });

  // AI Generation Running states
  const [isGenerating, setIsGenerating] = useState(false);
  const [aiResult, setAiResult] = useState<{
    title: string;
    content: string;
    isDemo?: boolean;
  } | null>(null);

  // New Course Creator form fields
  const [showNewCourseModal, setShowNewCourseModal] = useState(false);
  const [newCourse, setNewCourse] = useState({
    name: "",
    code: "",
    grade: "3° Grado",
    description: "",
    color: "indigo"
  });

  // New Resource Manual input
  const [showNewResourceModal, setShowNewResourceModal] = useState(false);
  const [newResource, setNewResource] = useState({
    title: "",
    type: "exercise_sheet" as Material["type"],
    content: "",
    tagsString: ""
  });

  // Syllabus interactive state
  const [selectedSyllabusGrade, setSelectedSyllabusGrade] = useState<"3° Grado" | "4° Grado" | "5° Grado" | "6° Grado" | "7° Grado" | "8° Grado" | "9° Grado">("3° Grado");
  const [selectedSyllabusSubject, setSelectedSyllabusSubject] = useState<"Matemáticas" | "Ciencias">("Matemáticas");
  const [selectedUnitIndex, setSelectedUnitIndex] = useState<number>(0);
  const [selectedLessonIndex, setSelectedLessonIndex] = useState<number>(0);
  const [selectedTopicIndex, setSelectedTopicIndex] = useState<number>(0);

  // Toast auto-clear
  useEffect(() => {
    if (notification) {
      const timer = setTimeout(() => setNotification(null), 5000);
      return () => clearTimeout(timer);
    }
  }, [notification]);

  // Persists to local storage
  const saveCoursesState = (updated: Course[]) => {
    setCourses(updated);
    localStorage.setItem("math_teacher_courses_v4", JSON.stringify(updated));
  };

  // Toggle publish state of an educational resource
  const handleTogglePublishMaterial = (courseId: string, materialId: string) => {
    const updated = courses.map(c => {
      if (c.id === courseId) {
        return {
          ...c,
          materials: c.materials.map(m => {
            if (m.id === materialId) {
              const nextPublished = !m.isPublished;
              showNotification(
                nextPublished 
                  ? `"${m.title}" ha sido publicado con éxito en el Portal del Alumno.`
                  : `"${m.title}" ha sido retirado del Portal del Alumno.`,
                "success"
              );
              return { ...m, isPublished: nextPublished };
            }
            return m;
          })
        };
      }
      return c;
    });
    saveCoursesState(updated);
  };

  const showNotification = (message: string, type: "success" | "error" | "info" = "success") => {
    setNotification({ message, type });
  };

  // Create a Course
  const handleCreateCourse = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCourse.name.trim() || !newCourse.code.trim()) {
      showNotification("Por favor, completa el nombre y el código de la asignatura.", "error");
      return;
    }

    const created: Course = {
      id: `course-${Date.now()}`,
      name: newCourse.name.trim(),
      code: newCourse.code.toUpperCase().trim(),
      grade: newCourse.grade,
      description: newCourse.description.trim() || "Sin descripción proporcionada.",
      color: newCourse.color,
      materials: []
    };

    const updated = [...courses, created];
    saveCoursesState(updated);
    setSelectedCourseId(created.id);
    setShowNewCourseModal(false);
    setNewCourse({
      name: "",
      code: "",
      grade: "3° Grado",
      description: "",
      color: "indigo"
    });
    showNotification(`El curso "${created.name}" fue creado exitosamente.`);
  };

  // Delete Course
  const handleDeleteCourse = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (confirm("¿Estás seguro de que deseas eliminar este curso y todos sus materiales asociados? Esta acción no se puede deshacer.")) {
      const updated = courses.filter(c => c.id !== id);
      saveCoursesState(updated);
      if (selectedCourseId === id && updated.length > 0) {
        setSelectedCourseId(updated[0].id);
      }
      showNotification("Asignatura eliminada.", "info");
    }
  };

  // Create a Material manually
  const handleAddNewResource = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newResource.title.trim() || !newResource.content.trim()) {
      showNotification("Por favor rellena el título y el contenido didáctico.", "error");
      return;
    }

    const targetCourse = courses.find(c => c.id === selectedCourseId);
    if (!targetCourse) {
      showNotification("Selecciona un curso válido antes de añadir.", "error");
      return;
    }

    const resource: Material = {
      id: `mat-${Date.now()}`,
      title: newResource.title.trim(),
      type: newResource.type,
      content: newResource.content,
      createdAt: new Date().toISOString(),
      tags: newResource.tagsString
        ? newResource.tagsString.split(",").map(t => t.trim()).filter(Boolean)
        : ["General"]
    };

    const updated = courses.map(c => {
      if (c.id === selectedCourseId) {
        return {
          ...c,
          materials: [resource, ...c.materials]
        };
      }
      return c;
    });

    saveCoursesState(updated);
    setShowNewResourceModal(false);
    setNewResource({ title: "", type: "exercise_sheet", content: "", tagsString: "" });
    showNotification(`Material "${resource.title}" añadido con éxito.`);
  };

  // Delete manual material
  const handleDeleteResource = (courseId: string, materialId: string) => {
    if (confirm("¿Eliminar este material didáctico?")) {
      const updated = courses.map(c => {
        if (c.id === courseId) {
          return {
            ...c,
            materials: c.materials.filter(m => m.id !== materialId)
          };
        }
        return c;
      });
      saveCoursesState(updated);
      showNotification("Material didáctico eliminado con éxito.", "info");
    }
  };

  // AI Script Generation Handler
  const handleGenerateAIScript = async () => {
    if (!aiInput.tema.trim()) {
      showNotification("Debes introducir un tema de matemáticas para generar el guion.", "error");
      return;
    }

    setIsGenerating(true);
    setAiResult(null);

    try {
      const response = await fetch("/api/ai/generate-script", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(aiInput)
      });

      if (!response.ok) {
        throw new Error("La solicitud falló o el servidor no pudo responder correctamente.");
      }

      const data = await response.json();
      if (data.success) {
        setAiResult({
          title: data.title,
          content: data.content,
          isDemo: data.isDemo
        });
        showNotification(
          data.isDemo 
            ? "Guion generado en Modo Demo (API Key pendiente)" 
            : "¡Guion pedagógico de matemáticas diseñado con éxito por Gemini!"
        );
      } else {
        throw new Error(data.error || "Fallo en la comunicación con el modelo generative.");
      }
    } catch (err: any) {
      console.error(err);
      showNotification(err.message || "Error al conectar con la API de IA.", "error");
    } finally {
      setIsGenerating(false);
    }
  };

  // Assign generated script to selected course
  const handleAssignGeneratedToCourse = (courseId: string) => {
    if (!aiResult) return;
    const targetCourse = courses.find(c => c.id === courseId);
    if (!targetCourse) {
      showNotification("Curso de destino no válido.", "error");
      return;
    }

    const newScriptMaterial: Material = {
      id: `mat-ai-${Date.now()}`,
      title: aiResult.title || `Guión IA: ${aiInput.tema}`,
      type: "script",
      content: aiResult.content,
      createdAt: new Date().toISOString(),
      tags: [aiInput.tema.split(" ")[0] || "Matemáticas", "Generado por IA"]
    };

    const updated = courses.map(c => {
      if (c.id === courseId) {
        return {
          ...c,
          materials: [newScriptMaterial, ...c.materials]
        };
      }
      return c;
    });

    saveCoursesState(updated);
    showNotification(`¡El guion "${newScriptMaterial.title}" se guardó en el curso "${targetCourse.name}"!`);
    setSelectedCourseId(courseId);
    setActiveTab("courses");
  };

  // Copy helper
  const handleCopyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    showNotification("¡Copiado al portapapeles exitosamente!", "success");
  };

  // Quick action from dashboard to select a course and open AI script form
  const handleQuickAI = (courseId?: string) => {
    if (courseId) {
      setSelectedCourseId(courseId);
      setAiInput(prev => ({ ...prev, cursoId: courseId }));
    }
    setActiveTab("ai-lab");
  };

  // Load official ESMATE syllabus topic to AI input
  const handleLoadTopicToAI = (
    gradeName: "3° Grado" | "4° Grado" | "5° Grado" | "6° Grado" | "7° Grado" | "8° Grado" | "9° Grado",
    unitNum: number,
    unitName: string,
    lessonNum: number,
    lessonName: string,
    topicName: string,
    subjectName?: "Matemáticas" | "Ciencias"
  ) => {
    const matchedCourse = courses.find(c => c.grade === gradeName) || courses[0];
    const isScienceVal = (subjectName === "Ciencias");
    const subjectTitle = isScienceVal ? "Ciencia, Tecnología y Salud" : "Matemáticas";
    
    const mathFormulaHint = isScienceVal 
      ? "Utiliza explicaciones científicas intuitivas, analogías biológicas, químicas o de física general acordes al nivel académico. Diseña preguntas de comprensión experimental al final."
      : "Utiliza LaTeX ($ y $$) para todas las expresiones matemáticas y fórmulas de manera elegante.";

    setAiInput({
      cursoId: matchedCourse?.id || "",
      tema: topicName,
      nivel: gradeName,
      tipoGuion: "discovery",
      duracion: 45,
      enfoque: unitNum === 3 || unitNum === 5 ? "visual" : unitNum === 1 || unitNum === 2 ? "discovery" : "real_world",
      instruccionesAdicionales: `Estructura esta clase del área oficial de ${subjectTitle} para el nivel de ${gradeName} de El Salvador, alineado con el plan curricular nacional de la Unidad ${unitNum}: "${unitName}", Lección ${lessonNum} ("${lessonName}"). Tema específico: "${topicName}". Recuerda que NO debes usar símbolos hashtag (#) ni almohadillas en ningún título. ${mathFormulaHint}`
    });
    
    setActiveTab("ai-lab");
    showNotification("¡Tema oficial cargado en el Laboratorio con enfoque curricular!", "success");
  };

  // Filter materials for course inspection
  const selectedCourse = courses.find(c => c.id === selectedCourseId) || courses[0];

  const filteredMaterials = selectedCourse
    ? selectedCourse.materials.filter(m => {
        const matchesQuery = 
          m.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          (m.tags && m.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase())));
        
        const matchesType = resourceTypeFilter === "all" || m.type === resourceTypeFilter;
        
        return matchesQuery && matchesType;
      })
    : [];

  // Colors dictionary mapping key to styling borders & backgrounds for courses
  const badgeColors: Record<string, string> = {
    indigo: "border-indigo-800 text-indigo-400 bg-indigo-950/40",
    teal: "border-emerald-800 text-emerald-400 bg-emerald-950/40",
    amber: "border-amber-800 text-amber-500 bg-amber-950/40",
    rose: "border-rose-800 text-rose-400 bg-rose-950/40",
    cyan: "border-cyan-800 text-cyan-400 bg-cyan-950/40",
  };

  return (
    <div className="flex flex-col min-h-screen bg-zinc-950 text-zinc-100 font-sans overflow-all">
      {/* Toast Notification */}
      {notification && (
        <div 
          className={`fixed top-4 right-4 z-50 p-4 rounded-xl shadow-2xl border flex items-center gap-3 max-w-md transition-all animate-bounce ${
            notification.type === "success" 
              ? "bg-emerald-950/90 border-emerald-800 text-emerald-200" 
              : notification.type === "error" 
                ? "bg-rose-950/90 border-rose-800 text-rose-200" 
                : "bg-indigo-950/90 border-indigo-800 text-indigo-200"
          }`}
        >
          {notification.type === "success" ? <Check className="w-5 h-5 text-emerald-400 shrink-0" /> : <AlertCircle className="w-5 h-5 text-rose-400 shrink-0" />}
          <div>
            <p className="text-sm font-semibold">{notification.message}</p>
          </div>
        </div>
      )}

      {/* Top Banner Navigation Bar (Conforming to Elegant Dark specification) */}
      <header className="h-16 border-b border-zinc-800 flex items-center justify-between px-6 bg-zinc-950/70 backdrop-blur-md sticky top-0 z-30">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-indigo-600 hover:bg-indigo-500 rounded flex items-center justify-center font-bold text-lg select-none cursor-pointer transition-colors shadow-[0_0_15px_rgba(79,70,229,0.3)]">
            {userRole === "docente" ? "Σ" : "⚛"}
          </div>
          <div className="flex flex-col">
            <h1 className="text-sm md:text-base font-bold tracking-tight text-zinc-100 flex items-center gap-1.5">
              {userRole === "docente" ? "Portal Matemático (Docente)" : "Portal del Alumno"}
              <span className={`text-[10px] px-2 py-0.5 rounded-full border font-mono font-bold uppercase ${
                userRole === "docente" 
                  ? "bg-indigo-500/10 text-indigo-400 border-indigo-500/30" 
                  : "bg-emerald-500/10 text-emerald-400 border-emerald-500/30 animate-pulse"
              }`}>
                {userRole === "docente" ? "Docente" : "Alumno"}
              </span>
            </h1>
            <p className="text-[10px] text-zinc-500 font-mono hidden sm:block">
              {userRole === "docente" ? "Planificador Pedagógico con IA" : "Clases y Recursos Publicados"}
            </p>
          </div>
        </div>

        {/* Desktop Tabs adjusted for selected role */}
        <nav className="flex gap-1 md:gap-3 text-xs md:text-sm font-medium">
          {userRole === "docente" ? (
            <>
              <button 
                id="tab-dashboard"
                onClick={() => setActiveTab("dashboard")} 
                className={`px-3 py-1.5 rounded-md transition-all cursor-pointer ${activeTab === "dashboard" ? "bg-zinc-800/80 text-indigo-400 border border-zinc-700" : "text-zinc-400 hover:text-zinc-100"}`}
              >
                Panel
              </button>
              <button 
                id="tab-courses"
                onClick={() => setActiveTab("courses")} 
                className={`px-3 py-1.5 rounded-md transition-all cursor-pointer ${activeTab === "courses" ? "bg-zinc-800/80 text-indigo-400 border border-zinc-700" : "text-zinc-400 hover:text-zinc-100"}`}
              >
                Cursos y Recursos
              </button>
              <button 
                id="tab-ai-lab"
                onClick={() => setActiveTab("ai-lab")} 
                className={`px-3 py-1.5 rounded-md transition-all cursor-pointer relative ${activeTab === "ai-lab" ? "bg-zinc-800/80 text-indigo-400 border border-zinc-700" : "text-zinc-400 hover:text-zinc-100"}`}
              >
                <span className="absolute -top-1 -right-1 w-2 h-2 bg-indigo-500 rounded-full animate-ping"></span>
                Laboratorio de Guiones IA
              </button>
              <button 
                id="tab-syllabus3"
                onClick={() => setActiveTab("syllabus3")} 
                className={`px-3 py-1.5 rounded-md transition-all cursor-pointer relative ${activeTab === "syllabus3" ? "bg-zinc-800/80 text-amber-400 border border-zinc-700" : "text-zinc-400 hover:text-zinc-100"}`}
              >
                <span className="absolute -top-1 -right-1 w-2 h-2 bg-amber-500 rounded-full animate-ping"></span>
                Programas ESMATE
              </button>
              <button 
                id="tab-books"
                onClick={() => setActiveTab("books")} 
                className={`px-3 py-1.5 rounded-md transition-all cursor-pointer relative ${activeTab === "books" ? "bg-zinc-800/80 text-emerald-400 border border-zinc-700" : "text-zinc-400 hover:text-emerald-100"}`}
              >
                Libros Oficiales
              </button>
              <button 
                id="tab-help"
                onClick={() => setActiveTab("help")} 
                className={`px-3 py-1.5 rounded-md transition-all cursor-pointer ${activeTab === "help" ? "bg-zinc-800/80 text-indigo-400 border border-zinc-700" : "text-zinc-400 hover:text-zinc-100"}`}
              >
                Guía Didáctica
              </button>
            </>
          ) : (
            <>
              <button 
                id="tab-student-portal"
                onClick={() => setActiveTab("student-portal")} 
                className={`px-3.5 py-1.5 rounded-md transition-all cursor-pointer border ${activeTab === "student-portal" ? "bg-emerald-900/40 text-emerald-400 border-emerald-800" : "text-zinc-400 hover:text-zinc-100 border-transparent"}`}
              >
                Mi Cuaderno Digital
              </button>
              <button 
                id="tab-books"
                onClick={() => setActiveTab("books")} 
                className={`px-3.5 py-1.5 rounded-md transition-all cursor-pointer border ${activeTab === "books" ? "bg-emerald-900/40 text-emerald-400 border-emerald-800" : "text-zinc-400 hover:text-zinc-100 border-transparent"}`}
              >
                Libros ESMATE / Ciencias
              </button>
            </>
          )}
        </nav>

        {/* User Switcher CAPSULE */}
        <div className="flex items-center gap-4">
          <div className="bg-zinc-900 border border-zinc-800 p-0.5 rounded-xl flex items-center shadow-inner">
            <button
              id="switch-docente"
              onClick={() => {
                setUserRole("docente");
                setActiveTab("dashboard");
                showNotification("Cargando espacio de trabajo docente. Control total activado.", "success");
              }}
              className={`px-2.5 py-1 text-[11px] font-bold rounded-lg transition-all cursor-pointer flex items-center gap-1.5 ${
                userRole === "docente"
                  ? "bg-indigo-600 text-white shadow-md font-semibold"
                  : "text-zinc-500 hover:text-zinc-350"
              }`}
              title="Cambiar a Vista Docente (Planificación)"
            >
              <BookOpen className="w-3 h-3" />
              <span className="hidden md:inline">Vista Docente</span>
            </button>
            <button
              id="switch-alumno"
              onClick={() => {
                setUserRole("alumno");
                setActiveTab("student-portal");
                // Select first published material if any, to give excellent responsive starting state
                const allPublished = courses.flatMap(c => c.materials.map(m => ({ ...m, courseName: c.name, courseGrade: c.grade }))).filter(m => m.isPublished);
                if (allPublished.length > 0) {
                  setStudentSelectedMaterialId(allPublished[0].id);
                }
                showNotification("Cargando Portal del Alumno. Acceso de solo lectura activo.", "info");
              }}
              className={`px-2.5 py-1 text-[11px] font-bold rounded-lg transition-all cursor-pointer flex items-center gap-1.5 ${
                userRole === "alumno"
                  ? "bg-emerald-600 text-white shadow-md font-semibold"
                  : "text-zinc-500 hover:text-zinc-350"
              }`}
              title="Cambiar a Vista Alumno (Solo Lectura)"
            >
              <GraduationCap className="w-3 h-3" />
              <span className="hidden md:inline">Vista Alumno</span>
            </button>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex flex-col items-end text-right hidden lg:flex">
              <span className="text-[10px] text-zinc-400 font-mono tracking-widest font-bold">MINED EL SALVADOR</span>
              <span className={`text-[9px] uppercase tracking-widest flex items-center gap-1 font-bold ${userRole === "docente" ? "text-indigo-400" : "text-emerald-400"}`}>
                <span className={`w-1.5 h-1.5 rounded-full animate-pulse ${userRole === "docente" ? "bg-indigo-400" : "bg-emerald-400"}`}></span>
                {userRole === "docente" ? "Docente Activo" : "Estudiante Conectado"}
              </span>
            </div>
            <div className={`w-8 h-8 rounded-full border flex items-center justify-center font-black shadow-sm text-xs select-none ${
              userRole === "docente" 
                ? "bg-gradient-to-tr from-indigo-800 to-indigo-950 border-indigo-500/30 text-indigo-200"
                : "bg-gradient-to-tr from-emerald-800 to-emerald-950 border-emerald-500/30 text-emerald-200"
            }`}>
              {userRole === "docente" ? "D" : "A"}
            </div>
          </div>
        </div>
      </header>

      {/* Main Sidebar & Action Panels Area */}
      <main className="flex-1 flex flex-col lg:flex-row overflow-hidden">
        
        {/* Left Sidebar: Course Organizer Panel */}
        {userRole === "docente" && (
          <aside className="w-full lg:w-64 border-r border-zinc-800 bg-zinc-950/20 p-5 shrink-0 flex flex-col space-y-6">
            
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Organizar Asignaturas</span>
                <button
                  id="btn-add-course"
                  onClick={() => setShowNewCourseModal(true)}
                  className="p-1 text-indigo-400 hover:text-indigo-300 hover:bg-zinc-800 rounded transition-all cursor-pointer"
                  title="Nuevo Curso"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              {courses.length === 0 ? (
                <p className="text-xs text-zinc-600 italic">No hay cursos registrados.</p>
              ) : (
                <ul className="space-y-1.5">
                  {courses.map((course) => {
                    const isActive = selectedCourseId === course.id;
                    return (
                      <li key={course.id}>
                        <button
                          onClick={() => {
                            setSelectedCourseId(course.id);
                            if (activeTab === "dashboard") {
                              setActiveTab("courses");
                            }
                          }}
                          className={`w-full flex items-center justify-between text-left px-3 py-2 rounded-lg text-xs transition-all border group ${
                            isActive 
                              ? "bg-indigo-950/40 text-indigo-300 border-indigo-800/80" 
                              : "bg-zinc-900/30 text-zinc-400 border-transparent hover:bg-zinc-800/40 hover:text-zinc-200"
                          }`}
                        >
                          <div className="flex items-center gap-2 overflow-hidden">
                            <span className="text-indigo-500 font-mono font-bold leading-none shrink-0">∫</span>
                            <span className="truncate">{course.name}</span>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <span className="text-[9px] opacity-75 font-mono px-1 bg-zinc-800 rounded text-zinc-500 shrink-0">
                              {course.code}
                            </span>
                            <button
                              onClick={(e) => handleDeleteCourse(course.id, e)}
                              className="text-zinc-600 hover:text-rose-400 opacity-0 group-hover:opacity-100 transition-opacity p-0.5"
                              title="Eliminar curso"
                            >
                              <Trash2 className="w-3 h-3" />
                            </button>
                          </div>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            <div className="space-y-4 pt-2 border-t border-zinc-900">
              <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest block">Herramientas IA</span>
              <div className="bg-zinc-900/40 rounded-xl p-4 border border-zinc-850 space-y-3">
                <div className="flex items-center gap-2.5">
                  <div className="p-1.5 bg-indigo-950 text-indigo-400 rounded border border-indigo-900">
                    <Sparkles className="w-3.5 h-3.5" />
                  </div>
                  <div className="overflow-hidden">
                    <h4 className="text-xs font-bold text-zinc-300">Generación Inteligente</h4>
                    <p className="text-[10px] text-zinc-500 truncate">Establece conceptos didácticos</p>
                  </div>
                </div>
                <button
                  id="btn-quick-nav-ai"
                  onClick={() => {
                    setAiInput(prev => ({ ...prev, cursoId: selectedCourseId }));
                    setActiveTab("ai-lab");
                  }}
                  className="w-full py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-[11px] rounded-md transition-colors text-center cursor-pointer block"
                >
                  Ingresar al Laboratorio
                </button>
              </div>
            </div>

            {/* Quick didactic tips ticker */}
            <div className="bg-zinc-900/10 p-4 border border-zinc-900/80 rounded-lg text-[11px] text-zinc-400 space-y-2 mt-auto">
              <div className="flex items-center gap-1 text-indigo-400 font-bold">
                <Lightbulb className="w-3.5 h-3.5" />
                <span>Recordatorio Didáctico</span>
              </div>
              <p className="leading-relaxed italic text-zinc-500">
                "El rigor matemático florece mejor sobre el terreno fértil de la intuición analógica y la visualización interactiva."
              </p>
            </div>
          </aside>
        )}

        {/* Primary Content Workspace (Adaptive view depending on active tab) */}
        <section className="flex-1 flex flex-col p-4 md:p-8 overflow-y-auto bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-zinc-900 via-zinc-950 to-zinc-950 min-h-0">
          
          {/* TAB 1: DASHBOARD VIEW */}
          {activeTab === "dashboard" && (
            <div className="space-y-8 animate-fade-in">
              <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-zinc-900 via-indigo-950 to-zinc-900 text-white p-6 md:p-10 shadow-xl border border-indigo-950/60">
                <div className="absolute inset-0 opacity-15 bg-[linear-gradient(to_right,#3f3f46_1px,transparent_1px),linear-gradient(to_bottom,#3f3f46_1px,transparent_1px)] bg-[size:32px_32px]"></div>
                <div className="relative z-10 max-w-3xl space-y-4">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 text-[10px] font-bold tracking-wider uppercase bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 rounded-full">
                    <Sparkles className="w-3 h-3 text-indigo-400" />
                    Diseñador Tecnopedagógico de Matemáticas
                  </span>
                  <h2 className="text-2xl md:text-4xl font-black tracking-tight text-white">
                    Optimiza tus Clases de Matemáticas con IA
                  </h2>
                  <p className="text-zinc-300 text-sm md:text-base leading-relaxed">
                    Genera guiones teóricos estructurados con LaTeX, prepara guías de ejercicios con resolución explicada y organiza tus recursos educativos para cada nivel educativo.
                  </p>
                  <div className="pt-2 flex flex-wrap gap-4">
                    <button
                      id="btn-banner-craft"
                      onClick={() => handleQuickAI(selectedCourseId)}
                      className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-sm rounded-lg shadow-lg shadow-indigo-600/20 transition-all flex items-center gap-2 cursor-pointer focus:ring-2 focus:ring-indigo-400"
                    >
                      <Sparkles className="w-4 h-4" />
                      Diseñar Guion con IA
                    </button>
                    <button
                      id="btn-banner-syllabus"
                      onClick={() => setActiveTab("syllabus3")}
                      className="px-5 py-2.5 bg-amber-600 hover:bg-amber-500 text-white font-bold text-sm rounded-lg shadow-lg shadow-amber-600/20 transition-all flex items-center gap-2 cursor-pointer focus:ring-2 focus:ring-amber-400"
                    >
                      <Calculator className="w-4 h-4" />
                      Programas ESMATE
                    </button>
                    <button
                      id="btn-banner-courses"
                      onClick={() => setActiveTab("courses")}
                      className="px-5 py-2.5 bg-zinc-800 hover:bg-zinc-700 text-zinc-100 border border-zinc-700 font-bold text-sm rounded-lg transition-all flex items-center gap-2 cursor-pointer"
                    >
                      <BookOpen className="w-4 h-4" />
                      Administrar Recursos
                    </button>
                  </div>
                </div>
              </div>

              {/* Stats Summary Bento-Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div className="bg-zinc-900/50 p-6 rounded-xl border border-zinc-850 flex items-center justify-between">
                  <div className="space-y-1">
                    <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider">Asignaturas Activas</span>
                    <p className="text-3xl font-black text-white font-mono">{courses.length}</p>
                  </div>
                  <div className="p-3 bg-indigo-950 text-indigo-400 rounded-xl border border-indigo-900/80">
                    <BookOpen className="w-5 h-5" />
                  </div>
                </div>

                <div className="bg-zinc-900/50 p-6 rounded-xl border border-zinc-850 flex items-center justify-between">
                  <div className="space-y-1">
                    <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider font-mono">Archivos Didácticos</span>
                    <p className="text-3xl font-black text-white font-mono">
                      {courses.reduce((acc, c) => acc + c.materials.length, 0)}
                    </p>
                  </div>
                  <div className="p-3 bg-emerald-950 text-emerald-400 rounded-xl border border-emerald-900/80">
                    <FileText className="w-5 h-5" />
                  </div>
                </div>

                <div className="bg-zinc-900/50 p-6 rounded-xl border border-zinc-850 flex items-center justify-between">
                  <div className="space-y-1">
                    <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider">Planificaciones con IA</span>
                    <p className="text-3xl font-black text-white font-mono">
                      {courses.reduce((acc, c) => acc + c.materials.filter(m => m.type === "script").length, 0)}
                    </p>
                  </div>
                  <div className="p-3 bg-amber-950 text-amber-500 rounded-xl border border-amber-900/80">
                    <Sparkles className="w-5 h-5" />
                  </div>
                </div>
              </div>

              {/* Course Selector Grid */}
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-zinc-850 pb-2">
                  <h3 className="text-sm font-bold text-zinc-400 uppercase tracking-widest flex items-center gap-2">
                    <Layers className="w-4 h-4 text-indigo-500" />
                    Asignaturas Disponibles
                  </h3>
                  <button
                    id="btn-shortcut-new-course"
                    onClick={() => setShowNewCourseModal(true)}
                    className="text-xs text-indigo-400 hover:text-indigo-300 font-bold flex items-center gap-1 cursor-pointer"
                  >
                    + Agregar asignatura
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {courses.map((c) => (
                    <div
                      key={c.id}
                      onClick={() => {
                        setSelectedCourseId(c.id);
                        setActiveTab("courses");
                      }}
                      className="bg-zinc-900/30 rounded-xl border border-zinc-850/80 p-5 hover:border-zinc-700 hover:bg-zinc-900/50 hover:translate-y-[-2px] transition-all cursor-pointer group flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between mb-3 text-[11px]">
                          <span className="font-mono bg-zinc-800 text-indigo-400 px-2 py-0.5 rounded font-semibold border border-zinc-700">
                            {c.code}
                          </span>
                          <span className="text-zinc-500">{c.materials.length} recursos asignados</span>
                        </div>
                        <h4 className="font-bold text-zinc-200 group-hover:text-indigo-400 transition-colors text-base mb-1.5">
                          {c.name}
                        </h4>
                        <p className="text-xs text-zinc-400 line-clamp-3 mb-4 leading-relaxed">
                          {c.description}
                        </p>
                      </div>

                      <div className="flex items-center justify-between pt-3 border-t border-zinc-800 text-[11px]">
                        <span className="font-semibold text-zinc-500 bg-zinc-950 px-2 py-1 rounded border border-zinc-850">
                          {c.grade}
                        </span>
                        <span className="text-indigo-400 font-bold hover:underline flex items-center gap-1">
                          Entrar a Unidad
                          <ChevronRight className="w-4 h-4 text-indigo-500 group-hover:translate-x-1 transition-transform" />
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Dynamic Didactic Advisor Panel */}
              <div className="bg-zinc-900/40 p-6 rounded-xl border border-zinc-800 space-y-4">
                <div className="flex items-center gap-2">
                  <Sigma className="w-5 h-5 text-indigo-400 animate-pulse" />
                  <h3 className="text-md font-bold text-zinc-100">Círculo de Didáctica Matemática</h3>
                </div>
                <p className="text-xs text-zinc-400 max-w-3xl leading-relaxed">
                  Para asegurar la asimilación a largo plazo del conocimiento formal, el portal matemático recomienda seguir un enfoque constructivista. Utiliza el 
                  <strong> Laboratorio de Guiones IA </strong> para generar plantillas de clase que incluyan <strong>"Preguntas Detonantes"</strong> antes de inducir fórmulas abstractas. El uso de LaTeX permite que los guiones muestren la notación matemática con la dignidad y precisión que tu alumnado merece.
                </p>
              </div>
            </div>
          )}

          {/* TAB: PORTAL DEL ALUMNO - MI CUADERNO DIGITAL */}
          {activeTab === "student-portal" && (
            <div className="space-y-6 animate-fade-in flex-1 flex flex-col">
              
              {/* Header inside Student Portal */}
              <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-zinc-950 via-emerald-950/30 to-zinc-950 p-6 md:p-8 shadow-xl border border-emerald-950/40">
                <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#3f3f46_1px,transparent_1px),linear-gradient(to_bottom,#3f3f46_1px,transparent_1px)] bg-[size:28px_28px]"></div>
                
                <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div className="space-y-2">
                    <span className="inline-flex items-center gap-1 px-3 py-1 text-[10px] font-bold tracking-wider uppercase bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-full">
                      <GraduationCap className="w-3.5 h-3.5" />
                      Espacio Académico de Solo Lectura
                    </span>
                    <h2 className="text-2xl md:text-3xl font-black text-white tracking-tight">
                      Mi Cuaderno <span className="text-emerald-400 font-extrabold">Digital</span>
                    </h2>
                    <p className="text-zinc-400 text-xs sm:text-sm">
                      Accede de forma interactiva a cada plan de clase, guía teórica o material de matemáticas provisto por tu docente en tiempo real.
                    </p>
                  </div>

                  {/* Student Study Progress Widget */}
                  {(() => {
                    const allPublished = courses.flatMap(c => 
                      c.materials
                        .filter(m => m.isPublished)
                        .map(m => ({ ...m, courseId: c.id, courseName: c.name }))
                    );
                    const completedCount = allPublished.filter(m => studentCompletedLessons.includes(m.id)).length;
                    const progressPercent = allPublished.length > 0 ? Math.round((completedCount / allPublished.length) * 100) : 0;
                    
                    return (
                      <div className="bg-zinc-900/80 border border-zinc-800 p-4 rounded-xl min-w-[240px] space-y-2.5 shadow-lg shrink-0">
                        <div className="flex items-center justify-between text-xs font-mono">
                          <span className="text-zinc-500 font-bold uppercase">Progreso de Estudio</span>
                          <span className="text-emerald-400 font-bold">{completedCount} / {allPublished.length} Leídos</span>
                        </div>
                        <div className="w-full bg-zinc-950 rounded-full h-2 overflow-hidden border border-zinc-900">
                          <div 
                            className="bg-gradient-to-r from-emerald-500 to-teal-400 h-full rounded-full transition-all duration-550"
                            style={{ width: `${progressPercent}%` }}
                          ></div>
                        </div>
                        <div className="flex items-center justify-between text-[11px]">
                          <span className="text-zinc-400">Objetivo de asimilación</span>
                          <span className="text-emerald-400 font-bold font-mono bg-emerald-950/40 border border-emerald-500/20 px-1.5 py-0.5 rounded">
                            {progressPercent}% Completado
                          </span>
                        </div>
                      </div>
                    );
                  })()}
                </div>
              </div>

              {/* Filtering Controls */}
              {(() => {
                const allPublished = courses.flatMap(c => 
                  c.materials
                    .filter(m => m.isPublished)
                    .map(m => ({ ...m, courseId: c.id, courseName: c.name, courseGrade: c.grade }))
                );

                if (allPublished.length === 0) {
                  return (
                    <div className="flex-1 bg-zinc-900/20 border border-zinc-850 rounded-2xl p-12 text-center flex flex-col items-center justify-center gap-4 max-w-4xl mx-auto my-6">
                      <div className="w-16 h-16 bg-emerald-950/40 text-emerald-500 rounded-full border border-emerald-800/40 flex items-center justify-center animate-pulse">
                        <Compass className="w-8 h-8" />
                      </div>
                      <div className="space-y-1.5 max-w-lg">
                        <h3 className="text-lg font-bold text-zinc-105">No se encuentran clases publicadas</h3>
                        <p className="text-xs text-zinc-400 leading-relaxed">
                          Tu docente no ha marcado ningún guión de clase ni taller experimental como publicado todavía. El Portal del Alumno se sincroniza de inmediato al publicarse materiales didácticos adicionales.
                        </p>
                      </div>
                      <button
                        onClick={() => {
                          setUserRole("docente");
                          setActiveTab("courses");
                          showNotification("¡Prueba publicando un guión editado en tu panel de docente!", "success");
                        }}
                        className="mt-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold rounded-lg transition-colors cursor-pointer"
                      >
                        Ir al Panel de Docente (Modo Simulador)
                      </button>
                    </div>
                  );
                }

                // If some published exists, proceed to render interactive viewer
                const currentSelected = allPublished.find(m => m.id === studentSelectedMaterialId) || allPublished[0];
                const isSelectedCompleted = studentCompletedLessons.includes(currentSelected?.id);

                return (
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                    
                    {/* Left Panel: Class Index Cards */}
                    <div className="lg:col-span-5 space-y-3 max-h-[640px] overflow-y-auto pr-1">
                      <div className="text-xs font-bold text-zinc-400 uppercase tracking-widest px-1 mb-1">
                        Clases Compartidas por tu Docente
                      </div>

                      {allPublished.map((material) => {
                        const isCompleted = studentCompletedLessons.includes(material.id);
                        const isSelectedStatus = currentSelected?.id === material.id;
                        
                        return (
                          <div
                            key={material.id}
                            onClick={() => setStudentSelectedMaterialId(material.id)}
                            className={`p-4 rounded-xl border transition-all cursor-pointer relative group flex flex-col gap-2.5 ${
                              isSelectedStatus
                                ? "bg-zinc-900/80 border-emerald-800/80 shadow-md shadow-emerald-950/20"
                                : "bg-zinc-900/30 hover:bg-zinc-900/50 border-zinc-850/80 text-zinc-300"
                            }`}
                          >
                            <div className="flex items-center justify-between">
                              <span className="text-[9px] uppercase font-mono px-2 py-0.5 rounded font-bold bg-zinc-950 text-emerald-400 border border-emerald-900/40">
                                {material.courseGrade}
                              </span>

                              <div className="flex items-center gap-1.5">
                                {isCompleted ? (
                                  <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 flex items-center gap-1" title="Has asimilado este tema">
                                    <Check className="w-3 h-3 text-emerald-400 shrink-0" />
                                    <span>Dominado</span>
                                  </span>
                                ) : (
                                  <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-zinc-950 text-zinc-500 border border-zinc-850 flex items-center gap-1">
                                    <BookOpen className="w-3 h-3 shrink-0" />
                                    <span>Pendiente</span>
                                  </span>
                                )}
                              </div>
                            </div>

                            <div>
                              <h3 className="font-bold text-sm text-zinc-100 group-hover:text-emerald-400 transition-colors line-clamp-2">
                                {material.title}
                              </h3>
                              <p className="text-[10px] text-zinc-500 font-bold font-mono mt-1">
                                Curso: {material.courseName}
                              </p>
                            </div>

                            <div className="flex flex-wrap gap-1">
                              {material.tags.map((tag, idx) => (
                                <span key={idx} className="text-[8.5px] bg-zinc-950 text-zinc-500 border border-zinc-900 px-1.5 py-0.5 rounded-md">
                                  #{tag}
                                </span>
                              ))}
                            </div>

                            <div className="flex items-center justify-between border-t border-zinc-850/40 pt-2.5 mt-1 text-[10px] text-zinc-650">
                              <span>Publicado el {new Date(material.createdAt).toLocaleDateString("es-ES")}</span>
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setStudentCompletedLessons(prev => {
                                    const exists = prev.includes(material.id);
                                    let next;
                                    if (exists) {
                                      next = prev.filter(x => x !== material.id);
                                      showNotification(`"${material.title}" marcado como pendiente.`, "info");
                                    } else {
                                      next = [...prev, material.id];
                                      showNotification(`¡Excelente! Has completado el estudio de "${material.title}".`, "success");
                                    }
                                    return next;
                                  });
                                }}
                                className={`px-2 py-0.5 font-bold rounded-md transition-colors ${
                                  isCompleted
                                    ? "bg-rose-955/30 text-rose-400 border border-rose-900/40 hover:bg-rose-955/50"
                                    : "bg-emerald-600 hover:bg-emerald-500 text-white shadow"
                                }`}
                              >
                                {isCompleted ? "Reabrir Estudio" : "Estudiado ✓"}
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {/* Right Panel: Content Study Area */}
                    <div className="lg:col-span-7 bg-zinc-900/40 border border-zinc-850 rounded-2xl flex flex-col overflow-hidden max-h-[640px] shadow-lg">
                      <div className="h-12 bg-zinc-900/70 border-b border-zinc-800 flex items-center justify-between px-5 font-mono text-[11px] text-zinc-500 shrink-0">
                        <div className="flex gap-1.5">
                          <span className="w-2.5 h-2.5 rounded-full bg-emerald-700"></span>
                          <span className="w-2.5 h-2.5 rounded-full bg-zinc-750"></span>
                          <span className="w-2.5 h-2.5 rounded-full bg-zinc-750"></span>
                        </div>
                        <div className="flex items-center gap-1.5 text-emerald-400 font-bold uppercase tracking-wider text-[10px]">
                          <GraduationCap className="w-3.5 h-3.5" />
                          <span>Lectura Activa Estudiante</span>
                        </div>
                        <button 
                          onClick={() => window.print()}
                          className="text-[11px] text-zinc-400 hover:text-emerald-400 flex items-center gap-1 cursor-pointer transition-colors"
                          title="Imprimir tema"
                        >
                          <Printer className="w-3.5 h-3.5" /> Imprimir
                        </button>
                      </div>

                      {/* Content Preview Container */}
                      <div className="flex-1 p-6 overflow-y-auto space-y-6 font-sans bg-zinc-950/40 leading-relaxed select-text select-all">
                        {currentSelected ? (
                          <div className="space-y-6">
                            
                            {/* Material top headers info */}
                            <div className="border-b border-zinc-900 pb-4 space-y-2">
                              <div className="flex items-center justify-between flex-wrap gap-2">
                                <span className="text-[10px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-bold uppercase tracking-widest px-2 py-0.5 rounded font-mono">
                                  {currentSelected.type === "script" && "Guión de Clase"}
                                  {currentSelected.type === "exercise_sheet" && "Taller Práctico"}
                                  {currentSelected.type === "guide" && "Guía Teórica"}
                                  {currentSelected.type === "exam" && "Evaluación"}
                                </span>
                                <span className="text-zinc-500 text-[10px] font-mono">
                                  Curso: {currentSelected.courseName} | Nivel: {currentSelected.courseGrade}
                                </span>
                              </div>
                              <h2 className="text-xl sm:text-2xl font-black text-white leading-tight">
                                {currentSelected.title}
                              </h2>
                              <p className="text-[11px] text-zinc-400 mt-1 font-mono uppercase tracking-widest flex items-center gap-1">
                                <Check className="w-3.5 h-3.5 text-emerald-400" />
                                <span>Verificación Rigurosa ESMATE MINED</span>
                              </p>
                            </div>

                            {/* Main Math Render Area */}
                            <div className="prose prose-invert prose-emerald text-sm text-zinc-300 max-w-none">
                              <LaTeXRenderer text={currentSelected.content} />
                            </div>

                            {/* Final completion callout */}
                            <div className="border-t border-zinc-900 pt-5 mt-6 bg-emerald-950/5 p-4 rounded-xl border border-emerald-950/20 space-y-3.5">
                              <div className="flex items-start gap-3">
                                <div className={`p-1.5 rounded-lg shrink-0 ${
                                  isSelectedCompleted 
                                    ? "bg-emerald-650 text-white" 
                                    : "bg-zinc-900 text-zinc-400 border border-zinc-800"
                                }`}>
                                  <Check className="w-4 h-4" />
                                </div>
                                <div className="space-y-1">
                                  <h4 className="text-xs font-bold text-zinc-200">
                                    {isSelectedCompleted ? "¡Felicidades! Clase estudiada y completada" : "Estudio interactivo activo"}
                                  </h4>
                                  <p className="text-[10.5px] text-zinc-500 leading-normal">
                                    {isSelectedCompleted 
                                      ? "Has consolidado de forma autónoma el estudio de esta clase de matemáticas. Puedes volver a leerla y repasar las fórmulas LaTeX siempre que lo necesites."
                                      : "Cuando termines de asimilar las ecuaciones, resolver los ejercicios integrados y transcribir las notas críticas a tu cuaderno físico, presiona el botón 'Terminar Estudio' para registrar tu constancia."
                                    }
                                  </p>
                                </div>
                              </div>
                              
                              <button
                                onClick={() => {
                                  setStudentCompletedLessons(prev => {
                                    const exists = prev.includes(currentSelected.id);
                                    let next;
                                    if (exists) {
                                      next = prev.filter(x => x !== currentSelected.id);
                                      showNotification("Hemos reabierto el estudio de esta lección.", "info");
                                    } else {
                                      next = [...prev, currentSelected.id];
                                      showNotification("¡Excelente! Has registrado la asimilación del tema curricular.", "success");
                                    }
                                    return next;
                                  });
                                }}
                                className={`w-full py-2 rounded-lg font-bold text-xs transition-colors cursor-pointer ${
                                  isSelectedCompleted
                                    ? "bg-zinc-800 hover:bg-zinc-700 text-zinc-300"
                                    : "bg-emerald-600 hover:bg-emerald-500 text-white font-semibold"
                                }`}
                              >
                                {isSelectedCompleted ? "Reabrir para Práctica Curricular" : "Marcar como Leído e Internalizado ✓"}
                              </button>
                            </div>

                          </div>
                        ) : (
                          <div className="h-full flex flex-col items-center justify-center text-center text-zinc-650 gap-2 py-12">
                            <Sigma className="w-10 h-10 text-zinc-800 animate-pulse" />
                            <p className="text-xs">Selecciona un tema publicado a la izquierda para iniciar tu sesión de lectura interactiva.</p>
                          </div>
                        )}
                      </div>
                    </div>

                  </div>
                );
              })()}

            </div>
          )}

          {/* TAB 2: COURSE & MATERIALS MANAGEMENT */}
          {activeTab === "courses" && selectedCourse && (
            <div className="space-y-6 animate-fade-in flex-1 flex flex-col">
              
              {/* Header inside selected course */}
              <div className="bg-zinc-900/40 border border-zinc-850 p-6 rounded-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                <div className="space-y-1.5 max-w-2xl">
                  <div className="flex items-center gap-3">
                    <span className="text-xs bg-indigo-900/60 border border-indigo-800 text-indigo-300 font-mono px-2 py-0.5 rounded-md font-bold">
                      {selectedCourse.code}
                    </span>
                    <span className="text-xs text-zinc-400 font-semibold">{selectedCourse.grade}</span>
                  </div>
                  <h2 className="text-2xl font-black tracking-tight text-white">{selectedCourse.name}</h2>
                  <p className="text-xs text-zinc-400">{selectedCourse.description}</p>
                </div>

                <div className="flex flex-wrap gap-2.5 shrink-0">
                  <button
                    id="btn-add-resource-modal"
                    onClick={() => setShowNewResourceModal(true)}
                    className="px-4 py-2 bg-zinc-800 hover:bg-zinc-750 text-indigo-400 border border-zinc-700 text-xs font-bold rounded-lg transition-colors cursor-pointer flex items-center gap-1.5"
                  >
                    <Plus className="w-4 h-4" />
                    Añadir Recursos Manuales
                  </button>
                  <button
                    id="btn-add-ai-resource"
                    onClick={() => {
                      setAiInput(prev => ({ ...prev, cursoId: selectedCourse.id }));
                      setActiveTab("ai-lab");
                    }}
                    className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold rounded-lg transition-colors cursor-pointer flex items-center gap-1.5 shadow-md shadow-indigo-600/10"
                  >
                    <Sparkles className="w-4 h-4" />
                    Diseñar Material con IA
                  </button>
                </div>
              </div>

              {/* Resource Filters */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 bg-zinc-900/10 border-b border-zinc-900 pb-4">
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Buscar recurso o etiqueta..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full sm:w-80 bg-zinc-900 border border-zinc-800 rounded-lg py-2 px-3 text-xs placeholder:text-zinc-600 font-sans focus:outline-none focus:border-zinc-700 focus:ring-1 focus:ring-zinc-700"
                  />
                </div>

                <div className="flex gap-2">
                  {["all", "script", "exercise_sheet", "guide", "exam"].map((type) => (
                    <button
                      key={type}
                      onClick={() => setResourceTypeFilter(type)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer border transition-all ${
                        resourceTypeFilter === type 
                          ? "bg-indigo-950 text-indigo-300 border-indigo-800/80" 
                          : "bg-zinc-900/40 text-zinc-400 border-zinc-900 hover:text-zinc-200"
                      }`}
                    >
                      {type === "all" && "Todos"}
                      {type === "script" && "Guiones de Clase"}
                      {type === "exercise_sheet" && "Fichas de Ejercicios"}
                      {type === "guide" && "Guías Teóricas"}
                      {type === "exam" && "Evaluaciones"}
                    </button>
                  ))}
                </div>
              </div>

              {/* Material Layout: Splits into list sidebar & active resource preview */}
              {selectedCourse.materials.length === 0 ? (
                <div className="bg-zinc-900/20 text-center py-16 rounded-xl border border-zinc-900 border-dashed space-y-4">
                  <p className="text-zinc-500 text-sm">Este curso aún no tiene materiales educativos asociados.</p>
                  <button
                    onClick={() => setActiveTab("ai-lab")}
                    className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold rounded-lg transition-all"
                  >
                    Crear Guion con Gemini IA
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch flex-1">
                  
                  {/* Left Column: Resource items scroll feed */}
                  <div className="lg:col-span-5 space-y-3 max-h-[600px] overflow-y-auto pr-1">
                    {filteredMaterials.length === 0 ? (
                      <p className="text-zinc-650 text-xs italic p-4">Ningún recurso coincide con los filtros aplicados.</p>
                    ) : (
                      filteredMaterials.map((material) => {
                        return (
                          <div
                            key={material.id}
                            className="bg-zinc-900/30 hover:bg-zinc-900/70 border border-zinc-850/80 p-4 rounded-xl transition-all relative group"
                          >
                            <div className="flex items-center justify-between mb-2">
                              <div className="flex items-center gap-1.5 flex-wrap">
                                <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded font-bold bg-zinc-800 text-indigo-300">
                                  {material.type === "script" && "Guión de Clase"}
                                  {material.type === "exercise_sheet" && "Taller Práctico"}
                                  {material.type === "guide" && "Guía Teórica"}
                                  {material.type === "exam" && "Evaluación"}
                                </span>
                                {material.isPublished && (
                                  <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center gap-1 cursor-default">
                                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                                    <span>Público</span>
                                  </span>
                                )}
                              </div>
                              
                              <button
                                onClick={() => handleDeleteResource(selectedCourse.id, material.id)}
                                className="text-zinc-500 hover:text-rose-400 p-1 rounded hover:bg-zinc-800 transition-colors cursor-pointer"
                                title="Eliminar recurso"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>

                            <h3 className="font-bold text-sm text-zinc-100 group-hover:text-indigo-400 pr-4 transition-colors mb-2">
                              {material.title}
                            </h3>

                            <div className="flex flex-wrap gap-1 mb-3">
                              {material.tags.map((tag, idx) => (
                                <span key={idx} className="text-[9px] bg-zinc-950 text-zinc-500 border border-zinc-850 px-1.5 py-0.5 rounded-md">
                                  #{tag}
                                </span>
                              ))}
                            </div>

                            <p className="text-[10px] text-zinc-600 font-mono">
                              Creado el: {new Date(material.createdAt).toLocaleDateString("es-ES")}
                            </p>

                            <div className="mt-3 flex items-center justify-between border-t border-zinc-855 pt-2">
                              <button
                                onClick={() => handleTogglePublishMaterial(selectedCourse.id, material.id)}
                                className={`text-[10.5px] font-bold py-1 px-2 rounded-lg transition-all cursor-pointer flex items-center gap-1 ${
                                  material.isPublished
                                    ? "bg-emerald-950/40 text-emerald-400 border border-emerald-850"
                                    : "bg-zinc-950/40 text-zinc-400 hover:text-zinc-200 border border-zinc-850"
                                }`}
                              >
                                <Compass className={`w-3.5 h-3.5 ${material.isPublished ? "text-emerald-400 animate-spin-slow" : "text-zinc-500"}`} />
                                <span>{material.isPublished ? "Público" : "No publicado"}</span>
                              </button>

                              <div className="flex gap-1.5">
                                <button
                                  onClick={() => handleCopyToClipboard(material.content)}
                                  className="text-zinc-400 hover:text-zinc-200 text-[11px] font-bold py-1 px-2 hover:bg-zinc-800 rounded transition-colors flex items-center gap-1 cursor-pointer"
                                >
                                  <Copy className="w-3.5 h-3.5" />
                                  Copiar Texto
                                </button>
                                <a
                                  href={`data:text/markdown;charset=utf-8,${encodeURIComponent(material.content)}`}
                                  download={`${material.title.toLowerCase().replace(/\s+/g, "_")}.md`}
                                  className="text-indigo-400 hover:text-indigo-300 text-[11px] font-bold py-1 px-2 hover:bg-zinc-800/80 rounded transition-colors flex items-center gap-1"
                                >
                                  Descargar
                                </a>
                              </div>
                            </div>
                          </div>
                        );
                      })
                    )}
                  </div>

                  {/* Right Column: Mathematical Render Area / Live LaTeX Engine */}
                  <div className="lg:col-span-7 bg-zinc-900/40 border border-zinc-850 rounded-2xl flex flex-col overflow-hidden max-h-[600px]">
                    <div className="h-12 bg-zinc-900/70 border-b border-zinc-800 flex items-center justify-between px-5 font-mono text-[11px] text-zinc-500">
                      <div className="flex gap-1.5">
                        <div className="w-2.5 h-2.5 rounded-full bg-zinc-700"></div>
                        <div className="w-2.5 h-2.5 rounded-full bg-zinc-700"></div>
                        <div className="w-2.5 h-2.5 rounded-full bg-zinc-700"></div>
                      </div>
                      <span>VISUALIZADOR_DISEñO_PEDAGOGICO.MD</span>
                      <button 
                        onClick={() => {
                          if (filteredMaterials.length > 0) {
                            window.print();
                          } else {
                            showNotification("No hay materiales cargados para imprimir.", "info");
                          }
                        }}
                        className="text-[11px] text-indigo-400 hover:underline flex items-center gap-1 cursor-pointer"
                      >
                        <Printer className="w-3.5 h-3.5" /> Imprimir / PDF
                      </button>
                    </div>

                    <div className="flex-1 p-6 overflow-y-auto space-y-4 font-sans bg-zinc-950/40 select-text">
                      {filteredMaterials.length === 0 ? (
                        <div className="h-full flex flex-col items-center justify-center text-center text-zinc-600 gap-2">
                          <Sigma className="w-8 h-8 text-zinc-800 animate-pulse" />
                          <p className="text-xs">Selecciona un elemento de la lista para renderizar su tipografía y ecuaciones.</p>
                        </div>
                      ) : (
                        <div className="space-y-6">
                          <div className="border-b border-zinc-900 pb-4">
                            <h2 className="text-xl font-black text-white">{filteredMaterials[0].title}</h2>
                            <p className="text-xs text-indigo-400 mt-1 font-mono uppercase tracking-widest">
                              Estructura Rigurosa Enriquecida / Compilador LaTeX Directo
                            </p>
                          </div>
                          <LaTeXRenderer text={filteredMaterials[0].content} />
                        </div>
                      )}
                    </div>
                  </div>

                </div>
              )}
            </div>
          )}

          {/* TAB 3: AI SCRIPT LAB */}
          {activeTab === "ai-lab" && (
            <div className="space-y-6 animate-fade-in">
              <div className="mb-4">
                <h2 className="text-2xl md:text-3xl font-light tracking-tight text-white">
                  Laboratorio de <span className="font-semibold text-indigo-400 tracking-tight">Guiones Clase con IA</span>
                </h2>
                <p className="text-zinc-400 text-xs md:text-sm mt-1">
                  Utiliza todo el poder pedagógico de Gemini para estructurar clases de matemáticas desafiantes, lúdicas e impecables.
                </p>
              </div>

              <div className="grid grid-cols-1 xl:grid-cols-5 gap-6 items-start">
                
                {/* Form Parameters area */}
                <div className="xl:col-span-2 flex flex-col gap-4">
                  <div className="bg-zinc-900/50 border border-zinc-850 rounded-2xl p-5 space-y-4">
                    <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest block border-b border-zinc-850 pb-1.5">
                      Parámetros de Entrada para Gemini
                    </span>

                    <div className="space-y-1.5">
                      <label className="text-xs text-zinc-400 font-semibold">Asignar a Curso Destino</label>
                      <select
                        value={aiInput.cursoId}
                        onChange={(e) => setAiInput({ ...aiInput, cursoId: e.target.value })}
                        className="w-full bg-zinc-900 border border-zinc-805 rounded-lg p-2.5 text-xs text-zinc-100 font-sans focus:outline-none"
                      >
                        {courses.map(c => (
                          <option key={c.id} value={c.id}>{c.name} ({c.code})</option>
                        ))}
                      </select>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-1.5">
                        <label className="text-xs text-zinc-400 font-semibold">Nivel Académico</label>
                        <input
                          type="text"
                          value={aiInput.nivel}
                          onChange={(e) => setAiInput({ ...aiInput, nivel: e.target.value })}
                          className="w-full bg-zinc-900 border border-zinc-805 rounded-lg p-2 px-3 text-xs text-zinc-100 focus:outline-none"
                          placeholder="e.g. Secundaria, Bachillerato"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-xs text-zinc-400 font-semibold">Duración (minutos)</label>
                        <input
                          type="number"
                          value={aiInput.duracion}
                          onChange={(e) => setAiInput({ ...aiInput, duracion: parseInt(e.target.value) || 45 })}
                          className="w-full bg-zinc-900 border border-zinc-805 rounded-lg p-2 px-3 text-xs text-zinc-100 focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs text-zinc-400 font-semibold font-sans">Tema o Contenido Matemático</label>
                      <input
                        type="text"
                        value={aiInput.tema}
                        onChange={(e) => setAiInput({ ...aiInput, tema: e.target.value })}
                        className="w-full bg-zinc-900 border border-zinc-805 rounded-lg p-2.5 text-xs font-semibold text-zinc-100 focus:outline-none"
                        placeholder="e.g. Teorema de Pitágoras"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-1.5">
                        <label className="text-xs text-zinc-400 font-semibold">Tipo de Guion</label>
                        <select
                          value={aiInput.tipoGuion}
                          onChange={(e) => setAiInput({ ...aiInput, tipoGuion: e.target.value as any })}
                          className="w-full bg-zinc-900 border border-zinc-805 rounded-lg p-2 text-xs focus:outline-none"
                        >
                          <option value="discovery">Búsqueda / Descubrimiento</option>
                          <option value="lecture">Clase Expositiva</option>
                          <option value="workshop">Taller Práctico / Problemas</option>
                          <option value="gamification">Gamificación / Lúdica</option>
                          <option value="evaluation">Evaluación Formativa</option>
                        </select>
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs text-zinc-400 font-semibold">Enfoque Primario</label>
                        <select
                          value={aiInput.enfoque}
                          onChange={(e) => setAiInput({ ...aiInput, enfoque: e.target.value as any })}
                          className="w-full bg-zinc-900 border border-zinc-805 rounded-lg p-2 text-xs focus:outline-none"
                        >
                          <option value="real_world">Vida Real & Aplicaciones</option>
                          <option value="rigor">Rigor Formal & Demostración</option>
                          <option value="visual">Visual & Representación</option>
                          <option value="discovery">Intuitivo & Descubrimiento</option>
                        </select>
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs text-zinc-400 font-semibold">Instrucciones Adicionales (Opcional)</label>
                      <textarea
                        value={aiInput.instruccionesAdicionales}
                        onChange={(e) => setAiInput({ ...aiInput, instruccionesAdicionales: e.target.value })}
                        rows={3}
                        className="w-full bg-zinc-900 border border-zinc-805 rounded-lg p-2.5 text-xs text-zinc-300 resize-none focus:outline-none focus:border-zinc-700"
                        placeholder="Usa ejemplos de física, añade Geogebra..."
                      />
                    </div>

                    <button
                      onClick={handleGenerateAIScript}
                      disabled={isGenerating}
                      className={`w-full py-3 font-bold rounded-lg transition-all flex items-center justify-center gap-2 cursor-pointer ${
                        isGenerating 
                          ? "bg-zinc-850 text-zinc-500 cursor-not-allowed border border-zinc-800" 
                          : "bg-indigo-600 hover:bg-indigo-500 hover:shadow-lg hover:shadow-indigo-600/10 text-white"
                      }`}
                    >
                      {isGenerating ? (
                        <>
                          <RotateCcw className="w-4 h-4 animate-spin text-indigo-400" />
                          <span>Gemini está calculando la didáctica...</span>
                        </>
                      ) : (
                        <>
                          <Sparkles className="w-4 h-4 text-zinc-100" />
                          <span>✨ Generar Material con Gemini</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="bg-zinc-900/10 p-4 border border-zinc-900 rounded-xl space-y-2 text-[11px] text-zinc-400">
                    <span className="font-bold text-zinc-300 flex items-center gap-1">
                      <HelpCircle className="w-3.5 h-3.5" />
                      ¿Cómo funciona el LaTeX?
                    </span>
                    <p className="leading-relaxed">
                      La IA de Gemini integrará automáticamente ecuaciones dinámicas en LaTeX utilizando $ para expresiones en línea (como $V = a^2$) y $$ para bloques matemáticos formales de gran impacto. El portal compila estos datos para presentártelos de forma profesional en tiempo real.
                    </p>
                  </div>
                </div>

                {/* Response / Preview Output Area */}
                <div className="xl:col-span-3 flex flex-col bg-zinc-900/40 border border-zinc-850 rounded-2xl overflow-hidden min-h-[500px]">
                  <div className="h-11 bg-zinc-900/70 border-b border-zinc-800 flex items-center px-4 justify-between font-mono text-[10px] text-zinc-500">
                    <div className="flex gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-indigo-500"></span>
                      <span className="w-2.5 h-2.5 rounded-full bg-indigo-700"></span>
                      <span className="w-2.5 h-2.5 rounded-full bg-zinc-800"></span>
                    </div>
                    <span>RESULTADO_GEMINI_COGNITIVO.MD</span>
                    {aiResult && (
                      <button 
                        onClick={() => handleCopyToClipboard(aiResult.content)}
                        className="text-indigo-400 hover:underline cursor-pointer"
                      >
                        Copiar Contenido
                      </button>
                    )}
                  </div>

                  <div className="flex-1 p-6 overflow-y-auto leading-relaxed select-text bg-zinc-950/20 max-h-[550px]">
                    {!aiResult && !isGenerating && (
                      <div className="h-full flex flex-col items-center justify-center text-center text-zinc-500 space-y-3 py-16">
                        <Sparkles className="w-10 h-10 text-zinc-700 animate-pulse" />
                        <div className="space-y-1">
                          <p className="text-sm font-bold text-zinc-300">Esperando parámetros pedagógicos</p>
                          <p className="text-xs text-zinc-500 max-w-sm px-4">Introduce un tema del plan de estudios escolar a la izquierda y presiona el botón para despertar a la Inteligencia Artificial.</p>
                        </div>
                      </div>
                    )}

                    {isGenerating && (
                      <div className="h-full flex flex-col items-center justify-center text-center space-y-4 py-16">
                        <div className="relative">
                          <div className="w-12 h-12 rounded-full border-4 border-indigo-900/30 border-t-indigo-500 animate-spin"></div>
                          <Sparkles className="w-5 h-5 text-indigo-400 absolute top-3.5 left-3.5 animate-bounce" />
                        </div>
                        <div className="space-y-1.5">
                          <p className="text-sm font-semibold text-zinc-300 animate-pulse">Generando estructura tecnopedagógica...</p>
                          <p className="text-xs text-zinc-500 max-w-xs leading-relaxed">
                            Formulando retos, objetivos didácticos, alertas de conceptos equivocados y desgloses de tiempos.
                          </p>
                        </div>
                        {/* Interactive pending indicator */}
                        <div className="font-mono text-[10px] text-zinc-650 bg-zinc-900/80 px-4 py-2 border border-zinc-850 rounded">
                          {"SOLICITANDO A model: gemini-3.5-flash..."}
                        </div>
                      </div>
                    )}

                    {aiResult && (
                      <div className="space-y-6">
                        {aiResult.isDemo && (
                          <div className="p-3 bg-amber-950/40 border border-amber-900 text-amber-300 rounded-lg text-[11px] leading-relaxed">
                            <strong>Clave API Ausente:</strong> Se ha generado un guion didáctico de alta fidelidad de forma local para fines demostrativos. Para ingresar tus propios temas o usar cualquier directiva pedagógica, ve al panel superior <strong>Settings &gt; Secrets</strong> y añade tu variable <strong>GEMINI_API_KEY</strong>.
                          </div>
                        )}
                        <LaTeXRenderer text={aiResult.content} />
                      </div>
                    )}
                  </div>

                  {aiResult && (
                    <div className="p-4 bg-zinc-950 border-t border-zinc-850 flex flex-col sm:flex-row items-center justify-between gap-3">
                      <span className="text-[10px] text-zinc-500 font-mono">
                        Asignando a: {courses.find(c => c.id === aiInput.cursoId)?.name || "Asignatura"}
                      </span>
                      <div className="flex gap-2 w-full sm:w-auto">
                        <button
                          onClick={() => {
                            if (confirm("¿Descartar el resultado actual?")) {
                              setAiResult(null);
                            }
                          }}
                          className="flex-1 sm:flex-none px-4 py-2 border border-zinc-850 text-zinc-300 text-xs rounded-md hover:bg-zinc-900 transition-colors cursor-pointer"
                        >
                          Limpiar
                        </button>
                        <button
                          onClick={() => handleAssignGeneratedToCourse(aiInput.cursoId)}
                          className="flex-1 sm:flex-none px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-xs text-white rounded-md font-bold transition-all shadow-md cursor-pointer"
                        >
                          Guardar en Curso
                        </button>
                      </div>
                    </div>
                  )}

                </div>

              </div>

            </div>
          )}
           {/* TAB 5: OFFICIAL SYLLABUS (3RD TO 9TH GRADE COHORTS) */}
          {activeTab === "syllabus3" && (() => {
            const currentSyllabus = selectedSyllabusGrade === "3° Grado"
              ? CURRICULUM_3_GRADE
              : selectedSyllabusGrade === "4° Grado"
                ? CURRICULUM_4_GRADE
                : selectedSyllabusGrade === "5° Grado"
                  ? CURRICULUM_5_GRADE
                  : selectedSyllabusGrade === "6° Grado"
                    ? CURRICULUM_6_GRADE
                    : selectedSyllabusGrade === "7° Grado"
                      ? CURRICULUM_7_GRADE
                      : selectedSyllabusGrade === "8° Grado"
                        ? (selectedSyllabusSubject === "Ciencias" ? CURRICULUM_8_CIENCIAS : CURRICULUM_8_GRADE)
                        : (selectedSyllabusSubject === "Ciencias" ? CURRICULUM_9_CIENCIAS : CURRICULUM_9_GRADE);
            const currentUnit = currentSyllabus[selectedUnitIndex] || currentSyllabus[0];
            const currentLesson = currentUnit?.lessons[selectedLessonIndex] || currentUnit?.lessons[0] || { name: "", number: 0, topics: [] };
            const currentTopic = currentLesson?.topics[selectedTopicIndex] || currentLesson?.topics[0] || { name: "" };

            return (
              <div className="space-y-6 animate-fade-in">
                {/* Header Section */}
                <div className="bg-zinc-900/40 p-6 rounded-2xl border border-zinc-850 space-y-4">
                  <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="px-3 py-1 text-[10px] uppercase font-mono bg-amber-500/10 text-amber-400 font-bold border border-amber-500/30 rounded-full">
                          {selectedSyllabusSubject === "Ciencias" ? "MINED / Ciencia y Tecnología" : "MINED / ESMATE Oficial"}
                        </span>
                        <span className="text-xs text-zinc-500">Plan de Estudio Autorizado Salvador - Educación Básica</span>
                      </div>
                      <h2 className="text-2xl md:text-3xl font-light tracking-tight text-white">
                        Programa de Estudio: <span className="font-semibold text-amber-400 tracking-tight">
                          {selectedSyllabusSubject === "Ciencias" ? "Ciencia, Tecnología y Salud" : "Matemáticas"} {selectedSyllabusGrade}
                        </span>
                      </h2>
                    </div>

                    {/* Interactive Grade & Subject Switcher Pills */}
                    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 self-start xl:self-auto">
                      {/* Grade Selector */}
                      <div className="flex flex-wrap items-center gap-2 bg-zinc-950 p-1.5 border border-zinc-850 rounded-xl shrink-0">
                        <button
                          onClick={() => {
                            setSelectedSyllabusGrade("3° Grado");
                            setSelectedSyllabusSubject("Matemáticas");
                            setSelectedUnitIndex(0);
                            setSelectedLessonIndex(0);
                            setSelectedTopicIndex(0);
                          }}
                          className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer flex items-center gap-1.5 ${
                            selectedSyllabusGrade === "3° Grado"
                              ? "bg-amber-500 text-black font-semibold"
                              : "text-zinc-400 hover:text-zinc-200"
                          }`}
                        >
                          <GraduationCap className="w-3.5 h-3.5" />
                          <span>3°</span>
                        </button>
                        <button
                          onClick={() => {
                            setSelectedSyllabusGrade("4° Grado");
                            setSelectedSyllabusSubject("Matemáticas");
                            setSelectedUnitIndex(0);
                            setSelectedLessonIndex(0);
                            setSelectedTopicIndex(0);
                          }}
                          className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer flex items-center gap-1.5 ${
                            selectedSyllabusGrade === "4° Grado"
                              ? "bg-amber-500 text-black font-semibold"
                              : "text-zinc-400 hover:text-zinc-200"
                          }`}
                        >
                          <GraduationCap className="w-3.5 h-3.5" />
                          <span>4°</span>
                        </button>
                        <button
                          onClick={() => {
                            setSelectedSyllabusGrade("5° Grado");
                            setSelectedSyllabusSubject("Matemáticas");
                            setSelectedUnitIndex(0);
                            setSelectedLessonIndex(0);
                            setSelectedTopicIndex(0);
                          }}
                          className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer flex items-center gap-1.5 ${
                            selectedSyllabusGrade === "5° Grado"
                              ? "bg-amber-500 text-black font-semibold"
                              : "text-zinc-400 hover:text-zinc-200"
                          }`}
                        >
                          <GraduationCap className="w-3.5 h-3.5" />
                          <span>5°</span>
                        </button>
                        <button
                          onClick={() => {
                            setSelectedSyllabusGrade("6° Grado");
                            setSelectedSyllabusSubject("Matemáticas");
                            setSelectedUnitIndex(0);
                            setSelectedLessonIndex(0);
                            setSelectedTopicIndex(0);
                          }}
                          className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer flex items-center gap-1.5 ${
                            selectedSyllabusGrade === "6° Grado"
                              ? "bg-amber-500 text-black font-semibold"
                              : "text-zinc-400 hover:text-zinc-200"
                          }`}
                        >
                          <GraduationCap className="w-3.5 h-3.5" />
                          <span>6°</span>
                        </button>
                        <button
                          onClick={() => {
                            setSelectedSyllabusGrade("7° Grado");
                            setSelectedSyllabusSubject("Matemáticas");
                            setSelectedUnitIndex(0);
                            setSelectedLessonIndex(0);
                            setSelectedTopicIndex(0);
                          }}
                          className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer flex items-center gap-1.5 ${
                            selectedSyllabusGrade === "7° Grado"
                              ? "bg-amber-500 text-black font-semibold"
                              : "text-zinc-400 hover:text-zinc-200"
                          }`}
                        >
                          <GraduationCap className="w-3.5 h-3.5" />
                          <span>7°</span>
                        </button>
                        <button
                          onClick={() => {
                            setSelectedSyllabusGrade("8° Grado");
                            setSelectedUnitIndex(0);
                            setSelectedLessonIndex(0);
                            setSelectedTopicIndex(0);
                          }}
                          className={`px-3.5 py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer flex items-center gap-1.5 ${
                            selectedSyllabusGrade === "8° Grado"
                              ? "bg-amber-500 text-black font-semibold"
                              : "text-zinc-400 hover:text-zinc-200"
                          }`}
                        >
                          <GraduationCap className="w-3.5 h-3.5" />
                          <span>8°</span>
                        </button>
                        <button
                          onClick={() => {
                            setSelectedSyllabusGrade("9° Grado");
                            setSelectedUnitIndex(0);
                            setSelectedLessonIndex(0);
                            setSelectedTopicIndex(0);
                          }}
                          className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer flex items-center gap-1.5 ${
                            selectedSyllabusGrade === "9° Grado"
                              ? "bg-amber-500 text-black font-semibold"
                              : "text-zinc-400 hover:text-zinc-200"
                          }`}
                        >
                          <GraduationCap className="w-3.5 h-3.5" />
                          <span>9°</span>
                        </button>
                      </div>

                      {/* Subject Selector */}
                      <div className="flex items-center gap-1 bg-zinc-950 p-1.5 border border-zinc-850 rounded-xl shrink-0">
                        <button
                          onClick={() => {
                            setSelectedSyllabusSubject("Matemáticas");
                            setSelectedUnitIndex(0);
                            setSelectedLessonIndex(0);
                            setSelectedTopicIndex(0);
                          }}
                          className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer flex items-center gap-1.5 ${
                            selectedSyllabusSubject === "Matemáticas"
                              ? "bg-indigo-600 text-white font-semibold"
                              : "text-zinc-400 hover:text-zinc-200"
                          }`}
                        >
                          <BookOpen className="w-3.5 h-3.5" />
                          <span>Matemáticas</span>
                        </button>
                        <button
                          onClick={() => {
                            if (selectedSyllabusGrade !== "8° Grado" && selectedSyllabusGrade !== "9° Grado") {
                              setSelectedSyllabusGrade("9° Grado");
                              showNotification("Cargando programa oficial de Ciencias de 9° Grado", "info");
                            }
                            setSelectedSyllabusSubject("Ciencias");
                            setSelectedUnitIndex(0);
                            setSelectedLessonIndex(0);
                            setSelectedTopicIndex(0);
                          }}
                          className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer flex items-center gap-1.5 relative ${
                            selectedSyllabusSubject === "Ciencias"
                              ? "bg-emerald-600 text-white font-semibold"
                              : "text-zinc-400 hover:text-zinc-200"
                          }`}
                        >
                          <Compass className="w-3.5 h-3.5" />
                          <span>Ciencias (8°/9°)</span>
                          {(selectedSyllabusGrade !== "8° Grado" && selectedSyllabusGrade !== "9° Grado") && (
                            <span className="absolute -top-1 -right-1 flex h-2 w-2">
                              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                            </span>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>

                  <p className="text-zinc-400 text-xs md:text-sm max-w-4xl leading-relaxed">
                    Navega de forma interactiva por el programa oficial de <strong>{selectedSyllabusGrade}</strong>. Selecciona un tema de la cuadrícula para activar su pizarra didáctica de apoyo o cárgalo directamente en el Diseñador IA para estructurar un sofisticado guion pedagógico en segundos.
                  </p>
                </div>

                {/* Main Interactive Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                  
                  {/* Column 1: Unidades de Estudio (col-span-3) */}
                  <div className="lg:col-span-3 space-y-2.5">
                    <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest block border-b border-zinc-850 pb-1">
                      Unidades Didácticas ({currentSyllabus.length})
                    </span>
                    <div className="space-y-2 max-h-[500px] overflow-y-auto pr-1">
                      {currentSyllabus.map((unit, idx) => {
                        const isSelected = selectedUnitIndex === idx;
                        return (
                          <button
                            key={unit.number}
                            onClick={() => {
                              setSelectedUnitIndex(idx);
                              setSelectedLessonIndex(0);
                              setSelectedTopicIndex(0);
                            }}
                            className={`w-full text-left p-3 rounded-xl border text-xs transition-all relative cursor-pointer group flex items-start gap-2.5 ${
                              isSelected
                                ? "bg-amber-950/30 border-amber-500/40 text-amber-300"
                                : "bg-zinc-900/30 border-zinc-850 text-zinc-400 hover:bg-zinc-900/60 hover:text-zinc-200"
                            }`}
                          >
                            <span className={`w-5 h-5 rounded flex items-center justify-center font-bold font-mono text-[10px] shrink-0 ${
                              isSelected ? "bg-amber-500/20 text-amber-400" : "bg-zinc-805 text-zinc-500"
                            }`}>
                              {unit.number}
                            </span>
                            <div className="overflow-hidden">
                              <h4 className="font-bold truncate leading-snug">{unit.name}</h4>
                              <p className="text-[10px] text-zinc-500 mt-0.5">{unit.lessons.length} lecciones en total</p>
                            </div>
                            {isSelected && (
                              <span className="absolute right-3 top-4 w-1.5 h-1.5 bg-amber-400 rounded-full"></span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Column 2: Lecciones y Temas de la Unidad (col-span-4) */}
                  <div className="lg:col-span-4 space-y-4">
                    <div className="space-y-1">
                      <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest block border-b border-zinc-850 pb-1">
                        Lecciones y Temas: Unidad {currentUnit?.number || 1}
                      </span>
                      <p className="text-[10px] text-zinc-500 italic truncate">{currentUnit?.name || ""}</p>
                    </div>

                    <div className="space-y-4 max-h-[460px] overflow-y-auto pr-1">
                      {!currentUnit || currentUnit.lessons.length === 0 ? (
                        <p className="text-xs text-zinc-650 italic">Unidad sin lecciones cargadas.</p>
                      ) : (
                        currentUnit.lessons.map((lesson, lessIdx) => {
                          const isLessonActive = selectedLessonIndex === lessIdx;
                          return (
                            <div key={lesson.number} className="bg-zinc-900/15 border border-zinc-900/80 rounded-xl p-3 space-y-2">
                              <h4 className="text-xs font-bold text-zinc-300 flex items-center gap-1.5 cursor-pointer" onClick={() => {
                                setSelectedLessonIndex(lessIdx);
                                setSelectedTopicIndex(0);
                              }}>
                                <span className="text-amber-500/80 font-mono text-[10px] font-bold">Lección {lesson.number}:</span>
                                <span className={`truncate ${isLessonActive ? "text-amber-300 font-semibold" : "text-zinc-400"}`}>{lesson.name}</span>
                              </h4>

                              <ul className="space-y-1 pl-2 border-l border-zinc-850">
                                {lesson.topics.map((topic, topIdx) => {
                                  const isTopicActive = isLessonActive && selectedTopicIndex === topIdx;
                                  return (
                                    <li key={topic.name}>
                                      <button
                                        onClick={() => {
                                          setSelectedLessonIndex(lessIdx);
                                          setSelectedTopicIndex(topIdx);
                                        }}
                                        className={`w-full text-left px-2.5 py-1.5 rounded-md text-[11px] transition-all flex items-center gap-2 relative group ${
                                          isTopicActive
                                            ? "bg-zinc-805 text-white font-semibold border-l border-amber-400 pl-3"
                                            : "text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/30"
                                        }`}
                                      >
                                        <span className={`w-1 h-1 rounded-full shrink-0 ${
                                          isTopicActive ? "bg-amber-400" : "bg-zinc-700"
                                        }`}></span>
                                        <span className="truncate leading-relaxed">{topic.name}</span>
                                        <ChevronRight className="w-3 h-3 text-zinc-650 absolute right-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                                      </button>
                                    </li>
                                  );
                                })}
                              </ul>
                            </div>
                          );
                        })
                      )}
                    </div>
                  </div>

                  {/* Column 3: Detalle y Playgrounds Interactivos de Apoyo (col-span-5) */}
                  <div className="lg:col-span-5 space-y-5 flex flex-col justify-between">
                    
                    {/* General Information Card */}
                    <div className="bg-zinc-900/40 p-5 rounded-2xl border border-zinc-850 space-y-4">
                      <div className="space-y-1.5 border-b border-zinc-850 pb-3">
                        <span className="text-[10px] font-mono text-zinc-550 block">Detalles del Tema Oficial</span>
                        <h3 className="text-sm font-bold text-white flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full bg-amber-400"></span>
                          {currentTopic?.name || "Sin selección"}
                        </h3>
                        <p className="text-[11px] text-zinc-400 leading-normal">
                          {currentUnit && currentLesson ? `Pertenece a la Unidad ${currentUnit.number}: "${currentUnit.name}" — Lección ${currentLesson.number}: "${currentLesson.name}".` : ""}
                        </p>
                      </div>

                      {/* AI Lab Integration Quick Trigger banner */}
                      <div className="bg-zinc-950 p-4 border border-zinc-850 rounded-xl space-y-3">
                        <div className="flex items-start gap-2 text-xs">
                          <Sparkles className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                          <div>
                            <span className="font-bold text-zinc-200 block text-[11px]">Integración con el Generador IA</span>
                            <p className="text-[10px] text-zinc-500 leading-normal mt-0.5">
                              Carga este contenido en el motor de inteligencia artificial para estructurar guiones explicados para tus alumnos.
                            </p>
                          </div>
                        </div>

                        <button
                          onClick={() => handleLoadTopicToAI(
                            selectedSyllabusGrade,
                            currentUnit.number,
                            currentUnit.name,
                            currentLesson.number,
                            currentLesson.name,
                            currentTopic.name,
                            selectedSyllabusSubject
                          )}
                          className="w-full py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs rounded-lg transition-colors cursor-pointer text-center flex items-center justify-center gap-1.5"
                        >
                          <Sparkles className="w-3.5 h-3.5" />
                          <span>✨ Preparar Guion de Clase en Laboratorio</span>
                        </button>
                      </div>
                    </div>

                    {/* Integrated Interactive Diagram Container */}
                    <div className="flex-1 flex flex-col justify-end pt-4">
                      <div className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest block border-b border-zinc-850 pb-1 mb-2">
                        Pizarra Interactiva Sugerida
                      </div>
                      <div className="translate-y-[-10px]">
                        <EducationalDiagram
                          title={currentTopic?.name || "Representación Conceptual"}
                          content={`${currentUnit?.name || ""} ${currentLesson?.name || ""}`}
                        />
                      </div>
                    </div>

                  </div>

                </div>
              </div>
            );
          })()}

          {/* TAB: LIBROS Y TEXTOS OFICIALES MINED */}
          {activeTab === "books" && (() => {
            const filteredBooks = OFFICIAL_BOOKS.filter(book => {
              const matchesSearch = bookSearchTerm === "" || 
                book.title.toLowerCase().includes(bookSearchTerm.toLowerCase()) ||
                book.description.toLowerCase().includes(bookSearchTerm.toLowerCase()) ||
                book.grade.toLowerCase().includes(bookSearchTerm.toLowerCase());
                
              const matchesGrade = bookSelectedGrade === "Todos" || book.grade === bookSelectedGrade;
              const matchesSubject = bookSelectedSubject === "Todos" || book.subject === bookSelectedSubject;
              const matchesType = bookSelectedType === "Todos" || book.type === bookSelectedType;
              
              return matchesSearch && matchesGrade && matchesSubject && matchesType;
            });

            return (
              <div className="space-y-6 animate-fade-in">
                {/* Header Banner */}
                <div className="bg-gradient-to-r from-zinc-900 via-zinc-900/60 to-emerald-950/20 p-6 rounded-2xl border border-zinc-850 space-y-3">
                  <div className="flex items-center gap-2">
                    <span className="px-3 py-1 text-[10px] uppercase font-mono bg-emerald-500/10 text-emerald-400 font-bold border border-emerald-500/30 rounded-full">
                      MINED / Recursos Digitales
                    </span>
                    <span className="text-xs text-zinc-500">Catálogo Nacional Oficial - El Salvador</span>
                  </div>
                  <h2 className="text-2xl md:text-3xl font-light tracking-tight text-white">
                    Textos Escolares y <span className="font-semibold text-emerald-400 tracking-tight">Guías Metodológicas</span>
                  </h2>
                  <p className="text-zinc-400 text-xs md:text-sm max-w-4xl leading-relaxed">
                    Consulta y descarga la colección oficial de libros de de estudio de <strong>ESMATE</strong> y <strong>Ciencia y Tecnología</strong>. Todo el material curricular autorizado para la Educación Básica y Tercer Ciclo salvadoreño, listo para complementar la preparación de tus guiones de clases por IA.
                  </p>
                </div>

                {/* Filter Controls Toolbar */}
                <div className="bg-zinc-900/30 p-4 rounded-xl border border-zinc-850 flex flex-col xl:flex-row gap-4 items-stretch xl:items-center justify-between">
                  {/* Search input bar */}
                  <div className="relative flex-1 max-w-md">
                    <Search className="absolute left-3.5 top-2.5 w-4 h-4 text-zinc-500" />
                    <input
                      type="text"
                      placeholder="Buscar por título, grado, descripción..."
                      value={bookSearchTerm}
                      onChange={(e) => setBookSearchTerm(e.target.value)}
                      className="w-full pl-10 pr-4 py-2 text-xs bg-zinc-950 border border-zinc-850 rounded-lg text-zinc-300 placeholder-zinc-650 focus:outline-none focus:border-emerald-500 transition-colors"
                    />
                  </div>

                  {/* Selector Group */}
                  <div className="flex flex-wrap items-center gap-3">
                    {/* Subject Selector widget */}
                    <div className="flex items-center bg-zinc-950 p-1 border border-zinc-850 rounded-lg shrink-0">
                      <span className="text-[10px] text-zinc-500 font-mono px-2 font-bold uppercase">Materia:</span>
                      {["Todos", "Matemáticas", "Ciencias"].map((subj) => (
                        <button
                          key={subj}
                          onClick={() => setBookSelectedSubject(subj)}
                          className={`px-2.5 py-1 text-[10px] font-bold rounded-md transition-all cursor-pointer ${
                            bookSelectedSubject === subj
                              ? "bg-emerald-600 text-white font-semibold"
                              : "text-zinc-500 hover:text-zinc-350"
                          }`}
                        >
                          {subj === "Todos" ? "Todas" : subj}
                        </button>
                      ))}
                    </div>

                    {/* Grade Selector pills */}
                    <div className="flex items-center bg-zinc-950 p-1 border border-zinc-850 rounded-lg max-w-xs overflow-x-auto shrink-0">
                      <span className="text-[10px] text-zinc-500 font-mono px-2 font-bold uppercase">Grado:</span>
                      {["Todos", "3° Grado", "4° Grado", "5° Grado", "6° Grado", "7° Grado", "8° Grado", "9° Grado"].map((g) => (
                        <button
                          key={g}
                          onClick={() => setBookSelectedGrade(g)}
                          className={`px-2 py-1 text-[10px] font-bold rounded-md transition-all whitespace-nowrap cursor-pointer ${
                            bookSelectedGrade === g
                              ? "bg-emerald-600/20 text-emerald-300 border border-emerald-500/30 font-semibold"
                              : "text-zinc-500 hover:text-zinc-350"
                          }`}
                        >
                          {g === "Todos" ? "Todos" : g.replace(" Grado", "")}
                        </button>
                      ))}
                    </div>

                    {/* Document Type Selector pills */}
                    <div className="flex items-center bg-zinc-950 p-1 border border-zinc-850 rounded-lg shrink-0">
                      <span className="text-[10px] text-zinc-500 font-mono px-2 font-bold uppercase">Tipo:</span>
                      {["Todos", "Libro de Texto", "Cuaderno de Ejercicios", "Guía Metodológica"].map((t) => (
                        <button
                          key={t}
                          onClick={() => setBookSelectedType(t)}
                          className={`px-2 py-1 text-[10px] font-bold rounded-md transition-all cursor-pointer ${
                            bookSelectedType === t
                              ? "bg-emerald-600 text-white font-semibold"
                              : "text-zinc-500 hover:text-zinc-350"
                          }`}
                        >
                          {t === "Todos" ? "Todos" : t === "Libro de Texto" ? "Libro" : t === "Cuaderno de Ejercicios" ? "Cuaderno" : "Guía"}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Grid representing books list */}
                {filteredBooks.length === 0 ? (
                  <div className="bg-zinc-905/40 border border-zinc-850 rounded-2xl p-12 text-center space-y-3">
                    <p className="text-sm text-zinc-500 italic">No se encontraron materiales para los filtros seleccionados.</p>
                    <button
                      onClick={() => {
                        setBookSearchTerm("");
                        setBookSelectedGrade("Todos");
                        setBookSelectedSubject("Todos");
                        setBookSelectedType("Todos");
                      }}
                      className="px-4 py-1.5 bg-zinc-800 text-xs font-bold text-zinc-300 hover:bg-zinc-750 rounded-lg cursor-pointer transition-all"
                    >
                      Restablecer Filtros
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {filteredBooks.map((book) => {
                      const isEsmate = book.subject === "Matemáticas";
                      return (
                        <div
                          key={book.id}
                          className="bg-zinc-900/30 p-4 border border-zinc-850 rounded-2xl space-y-4 hover:border-zinc-750 transition-all flex flex-col justify-between group overflow-hidden shadow-md"
                        >
                          {/* Book cover graphic style layout */}
                          <div className={`relative h-56 w-full rounded-xl overflow-hidden flex flex-col justify-between p-4 border ${book.colorTheme.border} ${book.colorTheme.bg}`}>
                            {/* Spine binding effect */}
                            <div className="absolute top-0 bottom-0 left-0 w-3 bg-zinc-950/20 border-r border-zinc-900/10 z-10"></div>
                            
                            {/* MINED / EL Salvador Header */}
                            <div className="flex items-center justify-between text-[8px] font-mono tracking-wider text-zinc-300 z-10">
                              <span>GOBIERNO DE EL SALVADOR</span>
                              <span>MINED</span>
                            </div>

                            {/* Center title & huge Grade number decoration */}
                            <div className="space-y-1 relative pl-3 z-10">
                              <span className="text-[10px] font-extrabold tracking-widest block font-mono text-zinc-200">
                                {isEsmate ? "MATEMÁTICA" : "CIENCIA Y TECNOLOGÍA"}
                              </span>
                              <div className="flex items-baseline gap-1">
                                <span className="text-5xl font-black tracking-tighter text-white font-mono leading-none">
                                  {book.grade.split("°")[0]}
                                </span>
                                <span className="text-xs text-zinc-300 font-bold leading-none">
                                  {book.grade.split(" ")[1]}
                                </span>
                              </div>
                              <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-400 mt-2">
                                {book.type}
                              </p>
                              {book.volume && book.volume !== "Único" && (
                                <span className="inline-block px-1.5 py-0.5 mt-1 text-[8px] font-mono font-bold bg-zinc-950/50 text-zinc-300 rounded border border-zinc-800">
                                  {book.volume}
                                </span>
                              )}
                            </div>

                            {/* Floating subject accent glyph */}
                            <div className="absolute right-4 bottom-12 opacity-15 text-6xl font-extrabold pointer-events-none font-mono text-zinc-200">
                              {isEsmate ? "Δ" : "⚛"}
                            </div>

                            {/* Footer brand strip */}
                            <div className="flex items-center justify-between text-[8px] border-t border-zinc-800/30 pt-2 text-zinc-400 z-10">
                              <span>Plan Nacional Oficial 2026</span>
                              <span className="px-1.5 py-0.5 rounded bg-zinc-950/60 font-mono text-[8px] text-emerald-400 font-bold border border-emerald-500/20">
                                {isEsmate ? "ESMATE" : "SALUD"}
                              </span>
                            </div>
                          </div>

                          {/* Info section below cover */}
                          <div className="space-y-3 flex-1 flex flex-col justify-between pl-1">
                            <div>
                              <div className="flex items-center justify-between gap-1.5">
                                <h4 className="text-xs font-bold text-zinc-100 leading-snug group-hover:text-emerald-400 transition-colors">
                                  {book.title}
                                </h4>
                              </div>
                              <p className="text-[11px] text-zinc-400 leading-relaxed text-justify mt-1">
                                {book.description}
                              </p>
                            </div>

                            <div className="space-y-1.5 pt-2">
                              {/* Direct Download PDF Redirect */}
                              <a
                                href={book.downloadUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="w-full py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-[10px] rounded-lg transition-colors cursor-pointer text-center flex items-center justify-center gap-1.5 shadow-sm"
                              >
                                <Download className="w-3.5 h-3.5" />
                                <span>Descargar PDF Oficial (MINED)</span>
                              </a>

                              {/* Action to load Syllabus Grade of this book */}
                              <button
                                onClick={() => {
                                  setSelectedSyllabusGrade(book.grade);
                                  setSelectedSyllabusSubject(book.subject);
                                  setSelectedUnitIndex(0);
                                  setSelectedLessonIndex(0);
                                  setSelectedTopicIndex(0);
                                  setActiveTab("syllabus3");
                                  showNotification(`Cargado programa de estudio estatal para ${book.grade} - ${book.subject}`, "success");
                                }}
                                className="w-full py-1.5 bg-zinc-850 hover:bg-zinc-800 text-zinc-300 font-semibold text-[10px] rounded-lg transition-all cursor-pointer text-center flex items-center justify-center gap-1.5 border border-zinc-750"
                              >
                                <Compass className="w-3.5 h-3.5 text-emerald-400" />
                                <span>Ver Temario de Clases</span>
                              </button>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })()}

          {/* TAB 4: HELP GUIDE */}
          {activeTab === "help" && (
            <div className="space-y-6 animate-fade-in max-w-4xl">
              <div className="border-b border-zinc-900 pb-3">
                <h2 className="text-2xl font-black text-white">Manual del Docente de Matemáticas</h2>
                <p className="text-zinc-500 text-xs">Alineación Pedagógica, Formatos LaTeX y Uso Seguro de la Inteligencia Artificial.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="bg-zinc-900/30 p-5 border border-zinc-850 rounded-xl space-y-2">
                    <h3 className="font-bold text-sm text-zinc-200">1. ¿Cómo estructurar temas para IA?</h3>
                    <p className="text-xs text-zinc-400 leading-relaxed text-justify">
                      Para obtener el mejor rendimiento del modelo <strong>Gemini 3.5-flash</strong>, especifica con precisión conceptual el alcance de la lección. Por ejemplo:
                    </p>
                    <ul className="text-xs text-zinc-450 space-y-1.5 list-disc pl-5">
                      <li>En lugar de <code className="bg-zinc-950 px-1 py-0.5 rounded text-indigo-400">"Áreas"</code>, escribe <code className="bg-zinc-950 px-1 py-0.5 rounded text-indigo-400">"Aproximación empírica del área del círculo con polígonos circunscritos"</code>.</li>
                      <li>Indica el nivel de comprensión para que no genere un rigor que confunda a jóvenes de primaria o viceversa.</li>
                    </ul>
                  </div>

                  <div className="bg-zinc-900/30 p-5 border border-zinc-850 rounded-xl space-y-2">
                    <h3 className="font-bold text-sm text-zinc-200">2. Taxonomías Educativas</h3>
                    <p className="text-xs text-zinc-400 leading-relaxed text-justify">
                      El motor de IA está entrenado con pautas de diseño tecnopedagógico. Incorpora la división temporal ideal (15% Lanzamiento, 50% Presentación de problema y demostración, 20% Ejercitación de cálculo y 15% Verificación formativa mediante Ticket de Salida).
                    </p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="bg-zinc-900/30 p-5 border border-zinc-850 rounded-xl space-y-2">
                    <h3 className="font-bold text-sm text-zinc-200 flex items-center gap-1.5">
                      <Sigma className="w-4 h-4 text-indigo-400" />
                      3. Referencias de Configuración de Fórmulas
                    </h3>
                    <p className="text-xs text-zinc-400 leading-relaxed text-justify">
                      Nuestro renderizador interpreta LaTeX para expresiones hermosas. Puedes usar el editor manual para redactar tus guías introduciendo estos códigos de muestra:
                    </p>
                    <div className="bg-zinc-950 p-4 rounded-lg font-mono text-[10px] text-zinc-400 space-y-4">
                      <div>
                        <p className="text-indigo-400 font-semibold mb-1">// Exponentes y Fracciones</p>
                        <code className="text-zinc-500 block bg-zinc-900/60 p-1.5 rounded">{"$$f(x) = \\frac{x^2 - 1}{x}$$"}</code>
                        <div className="mt-1.5 bg-slate-50/95 p-2 rounded-md border border-zinc-800">
                          <LaTeXRenderer text="$$f(x) = \\frac{x^2 - 1}{x}$$" />
                        </div>
                      </div>
                      <div>
                        <p className="text-indigo-400 font-semibold mb-1">// Matrices cuadradas de coordenadas</p>
                        <code className="text-zinc-500 block bg-zinc-900/60 p-1.5 rounded">{"$$\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}$$"}</code>
                        <div className="mt-1.5 bg-slate-50/95 p-2 rounded-md border border-zinc-800">
                          <LaTeXRenderer text="$$\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}$$" />
                        </div>
                      </div>
                      <div>
                        <p className="text-indigo-400 font-semibold mb-1">// Raíces y límites dinámicos</p>
                        <code className="text-zinc-500 block bg-zinc-900/60 p-1.5 rounded">{"$$\\lim_{h \\to 0} \\sqrt{x+h}$$"}</code>
                        <div className="mt-1.5 bg-slate-50/95 p-2 rounded-md border border-zinc-800">
                          <LaTeXRenderer text="$$\\lim_{h \\to 0} \\sqrt{x+h}$$" />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-zinc-900/30 p-5 border border-zinc-850 rounded-xl space-y-2">
                    <h3 className="font-bold text-sm text-zinc-200">4. Portabilidad del Material</h3>
                    <p className="text-xs text-zinc-400 leading-relaxed text-justify">
                      Puedes copiar instantáneamente los recursos para utilizarlos en entornos virtuales de aprendizaje, descargarlos como archivos <code className="bg-zinc-950 text-indigo-400 px-1 rounded">Markdown</code> estándar o exportar el contenido presionando el botón "Imprimir/PDF" para entregas impresas presenciales.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

        </section>
      </main>

      {/* FOOTER */}
      <footer className="h-10 border-t border-zinc-900 bg-zinc-950 flex items-center justify-between px-6 text-[10px] text-zinc-600 font-mono">
        <span>© 2026 Portal de Planificación para Profesionales de la Matemática.</span>
        <span className="hidden sm:inline">Desarrollado en Entorno de Alto Rendimiento</span>
      </footer>

      {/* NEW COURSE MODAL */}
      {showNewCourseModal && (
        <div className="fixed inset-0 bg-black/75 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <form 
            onSubmit={handleCreateCourse} 
            className="bg-zinc-900 border border-zinc-800 rounded-2xl max-w-md w-full p-6 space-y-4 shadow-2xl animate-fade-in"
          >
            <div className="border-b border-zinc-800 pb-2">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <Plus className="w-5 h-5 text-indigo-400" />
                Registrar Nueva Asignatura
              </h3>
              <p className="text-zinc-500 text-[11px] mt-0.5">Define los aspectos básicos que organizarán tus clases.</p>
            </div>

            <div className="space-y-1">
              <label className="text-xs text-zinc-400 font-semibold block">Nombre del Curso / Asignatura</label>
              <input
                type="text"
                required
                placeholder="e.g. Álgebra Lineal, Geometría Analítica"
                value={newCourse.name}
                onChange={(e) => setNewCourse({ ...newCourse, name: e.target.value })}
                className="w-full bg-zinc-950 border border-zinc-805 rounded-lg p-2.5 text-xs text-zinc-300 focus:outline-none focus:border-zinc-700"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-xs text-zinc-400 font-semibold block">Código</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. MAT-101"
                  value={newCourse.code}
                  onChange={(e) => setNewCourse({ ...newCourse, code: e.target.value })}
                  className="w-full bg-zinc-950 border border-zinc-805 rounded-lg p-2.5 text-xs text-zinc-300 focus:outline-none focus:border-zinc-700"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs text-zinc-400 font-semibold block">Nivel Educativo</label>
                <select
                  value={newCourse.grade}
                  onChange={(e) => setNewCourse({ ...newCourse, grade: e.target.value })}
                  className="w-full bg-zinc-950 border border-zinc-805 rounded-lg p-2.5 text-xs text-zinc-300 focus:outline-none focus:border-zinc-700"
                >
                  <option value="3° Grado">3° Grado</option>
                  <option value="4° Grado">4° Grado</option>
                  <option value="5° Grado">5° Grado</option>
                  <option value="6° Grado">6° Grado</option>
                  <option value="7° Grado">7° Grado</option>
                  <option value="8° Grado">8° Grado</option>
                  <option value="9° Grado">9° Grado</option>
                </select>
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs text-zinc-400 font-semibold block">Breve Descripción para el Alumno</label>
              <textarea
                value={newCourse.description}
                onChange={(e) => setNewCourse({ ...newCourse, description: e.target.value })}
                rows={2}
                placeholder="Indica qué competencias se desarrollarán..."
                className="w-full bg-zinc-950 border border-zinc-805 rounded-lg p-2.5 text-xs text-zinc-300 resize-none focus:outline-none focus:border-zinc-700"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs text-zinc-400 block font-semibold">Color Temático</label>
              <div className="flex gap-2">
                {["indigo", "teal", "amber", "rose", "cyan"].map((col) => (
                  <button
                    key={col}
                    type="button"
                    onClick={() => setNewCourse({ ...newCourse, color: col })}
                    className={`w-6 h-6 rounded-full border transition-all ${
                      col === "indigo" ? "bg-indigo-600" :
                      col === "teal" ? "bg-emerald-600" :
                      col === "amber" ? "bg-amber-600" :
                      col === "rose" ? "bg-rose-600" : "bg-cyan-600"
                    } ${newCourse.color === col ? "ring-2 ring-white scale-110 border-white" : "border-zinc-700"}`}
                  />
                ))}
              </div>
            </div>

            <div className="flex gap-2 pt-2 justify-end text-xs font-bold">
              <button
                type="button"
                onClick={() => setShowNewCourseModal(false)}
                className="px-4 py-2 border border-zinc-805 rounded-lg text-zinc-400 hover:text-zinc-200 cursor-pointer"
              >
                Cerrar
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-505 text-white rounded-lg transition-colors cursor-pointer"
              >
                Crear Asignatura
              </button>
            </div>
          </form>
        </div>
      )}

      {/* MANUAL RESOURCE CREATOR MODAL */}
      {showNewResourceModal && selectedCourse && (
        <div className="fixed inset-0 bg-black/75 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <form 
            onSubmit={handleAddNewResource}
            className="bg-zinc-900 border border-zinc-805 rounded-2xl max-w-2xl w-full p-6 space-y-4 shadow-2xl animate-fade-in"
          >
            <div className="border-b border-zinc-800 pb-2">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <FileCode className="w-5 h-5 text-indigo-400" />
                Registrar Recurso para: {selectedCourse.name}
              </h3>
              <p className="text-zinc-500 text-[10px] uppercase font-mono">Modo de Inserción Manual o Formulario Técnico</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-xs text-zinc-400 font-semibold block">Título del Material o Clase</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Teorema del Valor Medio"
                  value={newResource.title}
                  onChange={(e) => setNewResource({ ...newResource, title: e.target.value })}
                  className="w-full bg-zinc-950 border border-zinc-805 rounded-lg p-2 px-3 text-xs text-zinc-300 focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs text-zinc-400 font-semibold block">Tipo de Recurso</label>
                <select
                  value={newResource.type}
                  onChange={(e) => setNewResource({ ...newResource, type: e.target.value as any })}
                  className="w-full bg-zinc-950 border border-zinc-805 rounded-lg p-2 text-xs text-zinc-300 focus:outline-none"
                >
                  <option value="script">Guión de Clase (Estructura Pedagógica)</option>
                  <option value="exercise_sheet">Ficha de Ejercicios Prácticos</option>
                  <option value="guide">Guía Teórica de Conceptos</option>
                  <option value="exam">Evaluación Formativa o Quiz</option>
                </select>
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs text-zinc-400 font-semibold block">Etiquetas (Separadas por comas)</label>
              <input
                type="text"
                placeholder="e.g. Análisis, Cálculo, Derivadas"
                value={newResource.tagsString}
                onChange={(e) => setNewResource({ ...newResource, tagsString: e.target.value })}
                className="w-full bg-zinc-950 border border-zinc-805 rounded-lg p-2 px-3 text-xs text-zinc-300 focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <div className="flex justify-between items-center">
                <label className="text-xs text-zinc-400 font-semibold block">Cuerpo del Material (Soporta Markdown & LaTeX)</label>
                <span className="text-[10px] text-indigo-400 font-mono">Usa $$ para fórmulas</span>
              </div>
              <textarea
                required
                rows={10}
                placeholder="Escribe el contenido didáctico aquí. Puedes incorporar fórmulas matemáticas como $$x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$$"
                value={newResource.content}
                onChange={(e) => setNewResource({ ...newResource, content: e.target.value })}
                className="w-full bg-zinc-950 border border-zinc-805 rounded-lg p-3 text-xs text-zinc-300 font-mono focus:outline-none focus:border-zinc-700 focus:ring-1 focus:ring-zinc-750"
              />
            </div>

            <div className="flex gap-2 justify-end text-xs font-bold pt-2">
              <button
                type="button"
                onClick={() => setShowNewResourceModal(false)}
                className="px-4 py-2 border border-zinc-805 text-zinc-400 hover:text-zinc-200 cursor-pointer"
              >
                Cerrar
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-505 text-white rounded-lg transition-colors cursor-pointer animate-pulse"
              >
                Almacenar Material
              </button>
            </div>
          </form>
        </div>
      )}

    </div>
  );
}
