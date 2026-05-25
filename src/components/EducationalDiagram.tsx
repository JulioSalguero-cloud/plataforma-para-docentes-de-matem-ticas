import React, { useState } from "react";
import { Compass, BarChart, Hash, Layers, HelpCircle, RefreshCw, Sparkles, FlaskConical, Waves, Dna } from "lucide-react";

interface EducationalDiagramProps {
  title: string;
  content: string;
}

export default function EducationalDiagram({ title, content }: EducationalDiagramProps) {
  const normText = (title + " " + content).toLowerCase();

  // Determine which diagram type fits best
  let diagramType: "pythagoras" | "fractions" | "place-value" | "function-plotter" | "wave-physics" | "chemical-bonds" | "cell-structure" = "function-plotter";

  if (normText.includes("pitagoras") || normText.includes("pitágoras") || normText.includes("triáng") || normText.includes("triang") || normText.includes("hipotenusa")) {
    diagramType = "pythagoras";
  } else if (normText.includes("fraccion") || normText.includes("fracción") || normText.includes("equivalen") || normText.includes("repart")) {
    diagramType = "fractions";
  } else if (normText.includes("descomposi") || normText.includes("cifra") || normText.includes("decena") || normText.includes("natural") || normText.includes("posicional")) {
    diagramType = "place-value";
  } else if (normText.includes("célula") || normText.includes("tejido") || normText.includes("anatom") || normText.includes("fisiolog") || normText.includes("vegetal") || normText.includes("animal") || normText.includes("músculo") || normText.includes("riñón") || normText.includes("renal") || normText.includes("histológ") || normText.includes("germinación") || normText.includes("excreción")) {
    diagramType = "cell-structure";
  } else if (normText.includes("estequio") || normText.includes("químic") || normText.includes("soluci") || normText.includes("mol") || normText.includes("átomo") || normText.includes("dispersió") || normText.includes("soluto") || normText.includes("solubilidad") || normText.includes("concentra") || normText.includes("coligativa") || normText.includes("avogadro")) {
    diagramType = "chemical-bonds";
  } else if (normText.includes("mecánica") || normText.includes("onda") || normText.includes("sonido") || normText.includes("péndulo") || normText.includes("frecuencia") || normText.includes("oscila") || normText.includes("fuerza") || normText.includes("vector") || normText.includes("movimiento") || normText.includes("acústic") || normText.includes("torque") || normText.includes("aceleración") || normText.includes("leyes de newton")) {
    diagramType = "wave-physics";
  }

  // State for Pythagoras demo
  const [pythSideA, setPythSideA] = useState<number>(3);
  const [pythSideB, setPythSideB] = useState<number>(4);

  // State for Fractions demo
  const [fracNumerator, setFracNumerator] = useState<number>(3);
  const [fracDenominator, setFracDenominator] = useState<number>(4);

  // State for Place Value demo
  const [digitsInput, setDigitsInput] = useState<string>("4352");

  // State for Function Plotter
  const [waveFreq, setWaveFreq] = useState<number>(2);
  const [waveAmp, setWaveAmp] = useState<number>(40);

  // State for Science: Wave / Pendulum / Vector physics
  const [waveTension, setWaveTension] = useState<number>(30); // 10 to 50
  const [waveFrequency, setWaveFrequency] = useState<number>(3); // 1 to 5 Hz

  // State for Science: Chemical Concentration
  const [soluteGrams, setSoluteGrams] = useState<number>(25); // Grams of solute
  const [solventMl, setSolventMl] = useState<number>(500); // ml of solvent
  const [soluteType, setSoluteType] = useState<"NaCl" | "Sacarosa" | "CuSO4">("NaCl");

  // State for Science: Cells & Tissue Anatomy
  const [cellOrganelle, setCellOrganelle] = useState<"cloroplasto" | "núcleo" | "pared" | "mitocondria" | "vacuola" | "membrana">("núcleo");

  // 1) Pythagoras Math SVG calculations
  const scale = 18;
  const originX = 140;
  const originY = 160;
  const lengthA = pythSideA * scale; // horizontal
  const lengthB = pythSideB * scale; // vertical

  const vertexX1 = originX;
  const vertexY1 = originY;
  const vertexX2 = originX + lengthA;
  const vertexY2 = originY;
  const vertexX3 = originX;
  const vertexY3 = originY - lengthB;

  const hypLength = Math.sqrt(pythSideA * pythSideA + pythSideB * pythSideB);

  // 2) Place value calculations
  const cleanDigits = digitsInput.replace(/\D/g, "").slice(0, 4);
  const padDigits = cleanDigits.padStart(4, "0"); // pad to 4 characters [UM, C, D, U]
  const valUM = parseInt(padDigits[0]) || 0;
  const valC = parseInt(padDigits[1]) || 0;
  const valD = parseInt(padDigits[2]) || 0;
  const valU = parseInt(padDigits[3]) || 0;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-xl my-6">
      {/* Header of the diagram panel */}
      <div className="bg-slate-950 px-4 py-3 border-b border-slate-850 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="p-1.5 bg-indigo-500/10 text-indigo-400 rounded">
            {diagramType === "pythagoras" && <Compass className="w-4 h-4" />}
            {diagramType === "fractions" && <BarChart className="w-4 h-4" />}
            {diagramType === "place-value" && <Hash className="w-4 h-4" />}
            {diagramType === "function-plotter" && <Layers className="w-4 h-4" />}
            {diagramType === "wave-physics" && <Waves className="w-4 h-4" />}
            {diagramType === "chemical-bonds" && <FlaskConical className="w-4 h-4" />}
            {diagramType === "cell-structure" && <Dna className="w-4 h-4" />}
          </span>
          <div>
            <h5 className="text-xs font-bold text-slate-200 tracking-wide uppercase">
              Esquema Visual Interactivo
            </h5>
            <p className="text-[10px] text-slate-400">
              {diagramType === "pythagoras" && "Ilustración geométrica del Teorema de Pitágoras"}
              {diagramType === "fractions" && "Modelo continuo y de sectores para fracciones"}
              {diagramType === "place-value" && "Abaco moderno y valor posicional por color"}
              {diagramType === "function-plotter" && "Frecuencia, amplitud y oscilación analítica"}
              {diagramType === "wave-physics" && "Simulador Mecánico de Ondas y Frecuencia Física"}
              {diagramType === "chemical-bonds" && "Laboratorio del Soluto: Concentración y Solubilidad de Mezclas"}
              {diagramType === "cell-structure" && "Microscopio Virtual: Organelos y Fisiología Celular"}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-1.5 bg-slate-900 px-2 py-0.5 rounded text-[9px] font-mono text-indigo-400 tracking-wider uppercase border border-slate-800 animate-pulse">
          <Sparkles className="w-2.5 h-2.5" />
          Material Didáctico
        </div>
      </div>

      {/* Content Container */}
      <div className="p-5 text-slate-300">
        
        {/* ================= DIAGRAM A: PYTHAGORAS ================= */}
        {diagramType === "pythagoras" && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-5 gap-6 items-center">
              <div className="md:col-span-3 flex justify-center bg-slate-950/60 p-4 rounded-xl border border-slate-850/60 overflow-x-auto min-h-[240px]">
                <svg width="290" height="230" className="overflow-visible">
                  {/* Grid background */}
                  <defs>
                    <pattern id="pyth-grid" width="18" height="18" patternUnits="userSpaceOnUse">
                      <path d="M 18 0 L 0 0 0 18" fill="none" stroke="rgba(255,255,255,0.04)" strokeWidth="1" />
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#pyth-grid)" />

                  {/* Cateto A square background */}
                  <rect 
                    x={vertexX1} 
                    y={vertexY1} 
                    width={lengthA} 
                    height={lengthA} 
                    fill="rgba(59, 130, 246, 0.1)" 
                    stroke="#3b82f6" 
                    strokeWidth="1.5"
                    strokeDasharray="2,2"
                  />
                  <text x={vertexX1 + lengthA / 2} y={vertexY1 + lengthA / 2 + 4} className="fill-blue-400 text-[10px] font-bold text-center" textAnchor="middle">
                    a² = {pythSideA * pythSideA}
                  </text>

                  {/* Cateto B square background */}
                  <rect 
                    x={vertexX1 - lengthB} 
                    y={vertexY3} 
                    width={lengthB} 
                    height={lengthB} 
                    fill="rgba(16, 185, 129, 0.1)" 
                    stroke="#10b981" 
                    strokeWidth="1.5"
                    strokeDasharray="2,2"
                  />
                  <text x={vertexX1 - lengthB / 2} y={vertexY3 + lengthB / 2 + 4} className="fill-emerald-400 text-[10px] font-bold text-center" textAnchor="middle">
                    b² = {pythSideB * pythSideB}
                  </text>

                  {/* Right triangle shape */}
                  <polygon 
                    points={`${vertexX1},${vertexY1} ${vertexX2},${vertexY2} ${vertexX3},${vertexY3}`}
                    className="fill-indigo-500/20 stroke-indigo-400"
                    strokeWidth="2.5"
                  />

                  {/* Angle indicator */}
                  <rect x={vertexX1} y={vertexY1 - 8} width="8" height="8" className="fill-none stroke-zinc-500" strokeWidth="1" />

                  {/* Labels on sides */}
                  <text x={vertexX1 + lengthA / 2} y={vertexY1 - 6} className="fill-blue-300 text-xs font-semibold" textAnchor="middle">
                    a = {pythSideA}
                  </text>
                  <text x={vertexX3 + 8} y={vertexY3 + lengthB / 2 + 4} className="fill-emerald-300 text-xs font-semibold">
                    b = {pythSideB}
                  </text>
                  
                  {/* Tilted labels/calculations */}
                  <text 
                    x={(vertexX2 + vertexX3) / 2 + 10} 
                    y={(vertexY2 + vertexY3) / 2 - 10} 
                    className="fill-indigo-300 text-xs font-mono font-bold"
                  >
                    c ≈ {hypLength.toFixed(2)}
                  </text>
                </svg>
              </div>

              <div className="md:col-span-2 space-y-4">
                <div className="bg-slate-950 p-3.5 rounded-lg border border-slate-850 space-y-3">
                  <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest block">
                    Parámetros del Triángulo
                  </span>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs">
                      <span className="text-slate-400">Cateto Menor (a):</span>
                      <span className="text-blue-400 font-bold font-mono">{pythSideA} unidades</span>
                    </div>
                    <input 
                      type="range" 
                      min="2" 
                      max="6" 
                      value={pythSideA} 
                      onChange={(e) => setPythSideA(parseInt(e.target.value))}
                      className="w-full accent-blue-500"
                    />
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between text-xs">
                      <span className="text-slate-400">Cateto Mayor (b):</span>
                      <span className="text-emerald-400 font-bold font-mono">{pythSideB} unidades</span>
                    </div>
                    <input 
                      type="range" 
                      min="2" 
                      max="6" 
                      value={pythSideB} 
                      onChange={(e) => setPythSideB(parseInt(e.target.value))}
                      className="w-full accent-emerald-500"
                    />
                  </div>

                  <div className="pt-2 border-t border-slate-900 text-xs text-slate-300">
                    <p className="font-semibold text-slate-200">Ecuación geométrica real:</p>
                    <p className="font-mono text-zinc-400 text-[11px] mt-1 bg-slate-900 p-1.5 rounded text-center">
                      {`c = √(${pythSideA}² + ${pythSideB}²) = √(${pythSideA * pythSideA + pythSideB * pythSideB}) ≈ ${hypLength.toFixed(3)}`}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ================= DIAGRAM B: FRACTIONS ================= */}
        {diagramType === "fractions" && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-5 gap-6 items-center">
              <div className="md:col-span-3 flex flex-col items-center justify-center bg-slate-950/60 p-5 rounded-xl border border-slate-850/60 min-h-[240px] space-y-5">
                
                {/* Custom circular fraction visual */}
                <div className="flex flex-col sm:flex-row items-center gap-8 w-full justify-around">
                  
                  {/* Circle shape */}
                  <div className="relative">
                    <svg width="120" height="120" className="transform -rotate-90 overflow-visible">
                      <circle cx="60" cy="60" r="48" fill="rgba(30,41,59,0.5)" stroke="#334155" strokeWidth="2" />
                      
                      {/* Render sectors slice */}
                      {Array.from({ length: fracDenominator }).map((_, idx) => {
                        const angle = 360 / fracDenominator;
                        const startAngle = idx * angle;
                        const endAngle = (idx + 1) * angle;
                        
                        // Path calculations for standard pie segment SVG
                        const rad = Math.PI / 180;
                        const x1 = 60 + 48 * Math.cos(startAngle * rad);
                        const y1 = 60 + 48 * Math.sin(startAngle * rad);
                        const x2 = 60 + 48 * Math.cos(endAngle * rad);
                        const y2 = 60 + 48 * Math.sin(endAngle * rad);
                        
                        const isShaded = idx < fracNumerator;
                        
                        return (
                          <path
                            key={idx}
                            d={`M 60,60 L ${x1},${y1} A 48,48 0 0,1 ${x2},${y2} Z`}
                            fill={isShaded ? "rgba(99, 102, 241, 0.35)" : "transparent"}
                            stroke="#6366f1"
                            strokeWidth="1"
                          />
                        );
                      })}
                      
                      {/* Line division lines to make it clearly segmented */}
                      {Array.from({ length: fracDenominator }).map((_, idx) => {
                        const angle = idx * (360 / fracDenominator);
                        const rad = Math.PI / 180;
                        const x = 60 + 48 * Math.cos(angle * rad);
                        const y = 60 + 48 * Math.sin(angle * rad);
                        return (
                          <line
                            key={idx}
                            x1="60"
                            y1="60"
                            x2={x}
                            y2={y}
                            stroke="#475569"
                            strokeWidth="1.5"
                          />
                        );
                      })}
                    </svg>
                    <div className="text-center mt-2 text-[10px] text-indigo-300 font-bold">Distribución Circular</div>
                  </div>

                  {/* Horizontal Bar shape */}
                  <div className="w-full max-w-[150px] space-y-2">
                    <div className="flex border-2 border-indigo-400 h-8 rounded-md overflow-hidden bg-slate-900">
                      {Array.from({ length: fracDenominator }).map((_, idx) => {
                        const isShaded = idx < fracNumerator;
                        return (
                          <div 
                            key={idx} 
                            className={`flex-1 border-r border-indigo-900/60 last:border-r-0 h-full ${
                              isShaded ? "bg-indigo-500/40" : "bg-transparent"
                            }`}
                          />
                        );
                      })}
                    </div>
                    <div className="text-center text-[10px] text-indigo-300 font-bold">Barra de Equivalencia</div>
                  </div>

                </div>

                <div className="text-xs text-slate-400 font-mono text-center">
                  Porción representada: <span className="text-indigo-400 font-bold">{fracNumerator}</span> de <span className="text-indigo-400 font-bold">{fracDenominator}</span> partes = <span className="text-emerald-400 font-extrabold">{((fracNumerator / fracDenominator) * 100).toFixed(0)}%</span> del total.
                </div>
              </div>

              <div className="md:col-span-2 space-y-3">
                <div className="bg-slate-950 p-4 rounded-lg border border-slate-850 space-y-3">
                  <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest block">
                    Configurar Fracción
                  </span>

                  <div className="space-y-2">
                    <div className="flex justify-between text-xs">
                      <span className="text-slate-400">Numerador (partes tomadas):</span>
                      <span className="text-indigo-300 font-bold font-mono">{fracNumerator}</span>
                    </div>
                    <div className="flex gap-2">
                      <button 
                        onClick={() => setFracNumerator(Math.max(1, fracNumerator - 1))}
                        disabled={fracNumerator <= 1}
                        className="px-2.5 py-1 bg-slate-900 border border-slate-800 hover:bg-slate-800 disabled:opacity-30 rounded text-xs"
                      >
                        -
                      </button>
                      <button 
                        onClick={() => setFracNumerator(Math.min(fracDenominator, fracNumerator + 1))}
                        disabled={fracNumerator >= fracDenominator}
                        className="px-2.5 py-1 bg-slate-900 border border-slate-800 hover:bg-slate-800 disabled:opacity-30 rounded text-xs"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <div className="space-y-2 pt-1">
                    <div className="flex justify-between text-xs">
                      <span className="text-slate-400">Denominador (divisiones):</span>
                      <span className="text-indigo-300 font-bold font-mono">{fracDenominator}</span>
                    </div>
                    <div className="flex gap-2">
                      <button 
                        onClick={() => {
                          const val = Math.max(2, fracDenominator - 1);
                          setFracDenominator(val);
                          if (fracNumerator > val) setFracNumerator(val);
                        }}
                        disabled={fracDenominator <= 2}
                        className="px-2.5 py-1 bg-slate-900 border border-slate-800 hover:bg-slate-800 disabled:opacity-30 rounded text-xs"
                      >
                        -
                      </button>
                      <button 
                        onClick={() => setFracDenominator(Math.min(12, fracDenominator + 1))}
                        disabled={fracDenominator >= 12}
                        className="px-2.5 py-1 bg-slate-900 border border-slate-800 hover:bg-slate-800 disabled:opacity-30 rounded text-xs"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <div className="border-t border-slate-900 pt-3 text-center">
                    <div className="inline-block relative">
                      <span className="text-lg font-bold text-white block leading-none">{fracNumerator}</span>
                      <span className="w-8 h-0.5 bg-indigo-400 block my-1"></span>
                      <span className="text-lg font-bold text-white block leading-none">{fracDenominator}</span>
                    </div>
                  </div>

                </div>
              </div>
            </div>
          </div>
        )}

        {/* ================= DIAGRAM C: PLACE VALUE (3° GRADO) ================= */}
        {diagramType === "place-value" && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-5 gap-6 items-center">
              <div className="md:col-span-3 bg-slate-950/60 p-4 rounded-xl border border-slate-850/60 min-h-[240px] flex flex-col justify-between">
                
                {/* Colored Place Value columns */}
                <div className="grid grid-cols-4 gap-2.5 h-36 items-end mt-2">
                  
                  {/* Unidades de Millar */}
                  <div className="bg-slate-900/60 border border-blue-500/25 rounded-lg p-2 h-full flex flex-col justify-end items-center relative gap-1">
                    <span className="absolute top-1 text-[8px] font-mono font-bold text-blue-400">UM</span>
                    <div className="flex flex-col-reverse gap-1.5 w-full items-center overflow-hidden max-h-[105px]">
                      {Array.from({ length: valUM }).map((_, i) => (
                        <div key={i} className="w-full h-3 max-w-[28px] bg-blue-500/80 rounded-md shadow-sm border border-blue-400" />
                      ))}
                    </div>
                    <span className="text-xs font-mono font-black text-blue-400">{valUM}</span>
                  </div>

                  {/* Centenas */}
                  <div className="bg-slate-900/60 border border-red-500/25 rounded-lg p-2 h-full flex flex-col justify-end items-center relative gap-1">
                    <span className="absolute top-1 text-[8px] font-mono font-bold text-red-400">C</span>
                    <div className="flex flex-col-reverse gap-1.5 w-full items-center overflow-hidden max-h-[105px]">
                      {Array.from({ length: valC }).map((_, i) => (
                        <div key={i} className="w-full h-3 max-w-[28px] bg-red-500/80 rounded-md shadow-sm border border-red-400" />
                      ))}
                    </div>
                    <span className="text-xs font-mono font-black text-red-400">{valC}</span>
                  </div>

                  {/* Decenas */}
                  <div className="bg-slate-900/60 border border-emerald-500/25 rounded-lg p-2 h-full flex flex-col justify-end items-center relative gap-1">
                    <span className="absolute top-1 text-[8px] font-mono font-bold text-emerald-400">D</span>
                    <div className="flex flex-col-reverse gap-1.5 w-full items-center overflow-hidden max-h-[105px]">
                      {Array.from({ length: valD }).map((_, i) => (
                        <div key={i} className="w-full h-3 max-w-[28px] bg-emerald-500/80 rounded-md shadow-sm border border-emerald-400" />
                      ))}
                    </div>
                    <span className="text-xs font-mono font-black text-emerald-400">{valD}</span>
                  </div>

                  {/* Unidades */}
                  <div className="bg-slate-900/60 border border-amber-500/25 rounded-lg p-2 h-full flex flex-col justify-end items-center relative gap-1">
                    <span className="absolute top-1 text-[8px] font-mono font-bold text-amber-400">U</span>
                    <div className="flex flex-col-reverse gap-1.5 w-full items-center overflow-hidden max-h-[105px]">
                      {Array.from({ length: valU }).map((_, i) => (
                        <div key={i} className="w-full h-3 max-w-[28px] bg-amber-500/80 rounded-md shadow-sm border border-amber-400" />
                      ))}
                    </div>
                    <span className="text-xs font-mono font-black text-amber-400">{valU}</span>
                  </div>

                </div>

                {/* Mathematical expand */}
                <div className="border-t border-slate-900 pt-3 text-[10px] font-mono text-zinc-400 text-center space-y-1">
                  <div className="text-slate-200 font-bold">
                    Descomposición Sumativa:
                  </div>
                  <div>
                    <span className="text-blue-400">{valUM * 1000}</span> + <span className="text-red-400">{valC * 100}</span> + <span className="text-emerald-400">{valD * 10}</span> + <span className="text-amber-400">{valU}</span> = <span className="text-white font-bold text-xs">{parseInt(padDigits) || 0}</span>
                  </div>
                </div>

              </div>

              <div className="md:col-span-2 space-y-3">
                <div className="bg-slate-950 p-4 rounded-lg border border-slate-850 space-y-3">
                  <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest block">
                    Modificar Número
                  </span>

                  <div className="space-y-1.5">
                    <label className="text-xs text-slate-400 font-semibold">Valor (Máximo 4 cifras):</label>
                    <input
                      type="text"
                      className="w-full bg-slate-900 border border-slate-800 rounded px-2.5 py-1.5 text-xs text-white font-mono"
                      maxLength={4}
                      value={digitsInput}
                      onChange={(e) => setDigitsInput(e.target.value)}
                    />
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() => {
                        const r = Math.floor(1000 + Math.random() * 8999);
                        setDigitsInput(r.toString());
                      }}
                      className="w-full py-1.5 bg-slate-900 border border-slate-800 hover:bg-slate-800 rounded text-[10px] font-sans font-bold flex items-center justify-center gap-1 text-zinc-300"
                    >
                      <RefreshCw className="w-3 h-3" /> Generar Azar
                    </button>
                  </div>

                  <p className="text-[10px] text-zinc-500 leading-relaxed">
                    Escribe un número de hasta 4 cifras para ver cómo se descompone jerárquicamente en bloques de valor posicional en el ábaco.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ================= DIAGRAM D: WAVE plotter / GENERAL INTERACTIVE GRAPH ================= */}
        {diagramType === "function-plotter" && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-5 gap-6 items-center">
              <div className="md:col-span-3 flex justify-center bg-slate-950/60 p-4 rounded-xl border border-slate-850/60 min-h-[240px] overflow-x-auto">
                
                <svg width="290" height="200" className="overflow-visible">
                  {/* Outer coordinate frame */}
                  <line x1="10" y1="100" x2="280" y2="100" stroke="#475569" strokeWidth="1.5" />
                  <line x1="145" y1="10" x2="145" y2="190" stroke="#475569" strokeWidth="1.5" />
                  
                  {/* Grid lines */}
                  {Array.from({ length: 9 }).map((_, i) => {
                    const x = 15 + i * 32.5;
                    return <line key={`gx-${i}`} x1={x} y1="10" x2={x} y2="190" stroke="rgba(255,255,255,0.02)" strokeWidth="1" />;
                  })}
                  {Array.from({ length: 6 }).map((_, i) => {
                    const y = 25 + i * 30;
                    return <line key={`gy-${i}`} x1="10" y1={y} x2="280" y2={y} stroke="rgba(255,255,255,0.02)" strokeWidth="1" />;
                  })}

                  {/* Graph labels */}
                  <text x="275" y="93" className="fill-slate-500 text-[8px] font-mono">X</text>
                  <text x="150" y="18" className="fill-slate-500 text-[8px] font-mono">Y</text>

                  {/* Draw a trigonometric sine function path dynamically */}
                  <path
                    d={Array.from({ length: 270 }).map((_, xOffset) => {
                      const rad = (xOffset - 135) * (Math.PI / 180) * waveFreq;
                      const yOffset = 100 - Math.sin(rad) * waveAmp;
                      return `${xOffset === 0 ? "M" : "L"} ${xOffset + 10} ${yOffset}`;
                    }).join(" ")}
                    fill="none"
                    stroke="#818cf8"
                    strokeWidth="2.5"
                  />

                  {/* Math text inside */}
                  <text x="15" y="24" className="fill-indigo-300 text-[10px] font-mono font-bold">
                    f(x) = {waveAmp / 10} · sen({waveFreq}x)
                  </text>
                </svg>

              </div>

              <div className="md:col-span-2 space-y-4">
                <div className="bg-slate-950 p-4 rounded-lg border border-slate-850 space-y-3">
                  <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest block">
                    Modulación de Gráficos
                  </span>

                  <div className="space-y-1.5">
                    <div className="flex justify-between text-xs">
                      <span className="text-zinc-400">Frecuencia angular (ω):</span>
                      <span className="text-indigo-400 font-bold font-mono">{waveFreq} Hz</span>
                    </div>
                    <input 
                      type="range"
                      min="1"
                      max="5"
                      step="1"
                      value={waveFreq}
                      onChange={(e) => setWaveFreq(parseInt(e.target.value))}
                      className="w-full accent-indigo-500"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex justify-between text-xs">
                      <span className="text-zinc-400">Amplitud Máxima (a):</span>
                      <span className="text-indigo-400 font-bold font-mono">{(waveAmp / 10).toFixed(1)} m</span>
                    </div>
                    <input 
                      type="range"
                      min="10"
                      max="70"
                      step="5"
                      value={waveAmp}
                      onChange={(e) => setWaveAmp(parseInt(e.target.value))}
                      className="w-full accent-indigo-500"
                    />
                  </div>

                  <p className="text-[10px] text-zinc-500 leading-relaxed font-sans">
                    Nuestra pizarra tiene soporte matemático completo. Cambia los parámetros trigonométricos para ver la respuesta oscilatoria física en tiempo real.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ================= DIAGRAM E: WAVE PHYSICS & MECHANICAL FREQUENCY ================= */}
        {diagramType === "wave-physics" && (() => {
          // Tension impacts velocity: v = sqrt(T * 10)
          const velocity = Math.sqrt(waveTension * 10);
          const wavelength = velocity / waveFrequency; // lambda = v / f
          const period = 1 / waveFrequency; // T = 1 / f
          
          return (
            <div className="space-y-4 animate-fade-in">
              <div className="grid grid-cols-1 md:grid-cols-5 gap-6 items-center">
                
                {/* Visual String representation */}
                <div className="md:col-span-3 flex flex-col justify-between bg-slate-950/65 p-4 rounded-xl border border-slate-850 min-h-[250px] relative">
                  <div className="text-[9px] font-mono text-indigo-400 absolute top-2 right-3 uppercase select-none tracking-widest">
                    Osciloscopio de Ondas Mecánicas
                  </div>
                  
                  {/* Real interactive SVG Wave */}
                  <div className="flex-1 flex items-center justify-center py-4">
                    <svg width="340" height="150" className="overflow-visible">
                      {/* Central equilibrium line */}
                      <line x1="10" y1="75" x2="330" y2="75" stroke="rgba(255,255,255,0.08)" strokeDasharray="4,4" />
                      
                      {/* Wave string guide line */}
                      <path
                        d={Array.from({ length: 150 }).map((_, i) => {
                          const x = 10 + i * 2.13;
                          const angle = (i / 150) * Math.PI * 2 * (320 / wavelength);
                          const y = 75 - Math.sin(angle) * 35;
                          return `${i === 0 ? "M" : "L"} ${x} ${y}`;
                        }).join(" ")}
                        fill="none"
                        stroke="#22d3ee"
                        strokeWidth="1.5"
                        opacity="0.3"
                      />

                      {/* Display particles along the string of beads */}
                      {Array.from({ length: 30 }).map((_, idx) => {
                        const x = 15 + idx * 10.5;
                        const angle = (idx / 30) * Math.PI * 2 * (320 / wavelength);
                        const y = 75 - Math.sin(angle) * 35;
                        
                        return (
                          <g key={idx}>
                            <circle 
                              cx={x} 
                              cy={y} 
                              r="3.5" 
                              className={`${idx === 0 ? "fill-red-500 animate-ping" : "fill-cyan-400"}`} 
                            />
                            {idx % 5 === 0 && (
                              <line x1={x} y1="75" x2={x} y2={y} stroke="rgba(34, 211, 238, 0.15)" strokeWidth="0.75" />
                            )}
                          </g>
                        );
                      })}
                    </svg>
                  </div>

                  <div className="bg-slate-900/80 p-2.5 rounded-lg border border-slate-800 grid grid-cols-3 gap-2 text-center text-[10px] font-mono text-zinc-400">
                    <div>
                      <span className="block text-zinc-500 uppercase text-[8px]">Velocidad (v)</span>
                      <strong className="text-cyan-400 font-bold">{velocity.toFixed(2)} m/s</strong>
                    </div>
                    <div>
                      <span className="block text-zinc-500 uppercase text-[8px]">Longitud (λ)</span>
                      <strong className="text-amber-400 font-bold">{wavelength.toFixed(1)} cm</strong>
                    </div>
                    <div>
                      <span className="block text-zinc-500 uppercase text-[8px]">Periodo (T)</span>
                      <strong className="text-purple-400 font-bold">{period.toFixed(3)} s</strong>
                    </div>
                  </div>
                </div>

                {/* Physics Sliders */}
                <div className="md:col-span-2 space-y-4">
                  <div className="bg-slate-950 p-4 rounded-lg border border-slate-850 space-y-3">
                    <span className="text-[10px] font-bold text-cyan-400 uppercase tracking-widest block">
                      Parámetros de Tensión y Medición
                    </span>

                    <div className="space-y-1.5">
                      <div className="flex justify-between text-xs">
                        <span className="text-zinc-400">Tensión de Cuerda (T):</span>
                        <span className="text-cyan-400 font-bold font-mono">{waveTension} N</span>
                      </div>
                      <input 
                        type="range"
                        min="10"
                        max="50"
                        step="2"
                        value={waveTension}
                        onChange={(e) => setWaveTension(parseInt(e.target.value))}
                        className="w-full accent-cyan-500"
                      />
                      <span className="text-[9px] text-zinc-500 block">A mayor tensión, la velocidad de propagación es mayor. (v = √(T/μ))</span>
                    </div>

                    <div className="space-y-1.5 pt-1">
                      <div className="flex justify-between text-xs">
                        <span className="text-zinc-400">Frecuencia del Oscilador (f):</span>
                        <span className="text-cyan-400 font-bold font-mono">{waveFrequency} Hz</span>
                      </div>
                      <input 
                        type="range"
                        min="1"
                        max="5"
                        step="1"
                        value={waveFrequency}
                        onChange={(e) => setWaveFrequency(parseInt(e.target.value))}
                        className="w-full accent-cyan-500"
                      />
                      <span className="text-[9px] text-zinc-500 block">La frecuencia determina los ciclos creados por segundo.</span>
                    </div>

                    <div className="pt-2 border-t border-slate-900 bg-slate-900/30 p-2 rounded text-[10px] text-slate-400 space-y-1">
                      <span className="font-bold text-slate-300 block uppercase text-[8px]">Principios del Programa MINED:</span>
                      <p className="leading-relaxed">
                        Este simulador refleja las Ondas Mecánicas y Acústicas. Modificando la frecuencia y la tensión mecánica, se asimila de forma pragmática la ley universal de las ondas: $$v = \lambda \cdot f$$.
                      </p>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          );
        })()}

        {/* ================= DIAGRAM F: CHEMISTRY CONCENTRATION & SOLUBILITY ================= */}
        {diagramType === "chemical-bonds" && (() => {
          // Calculations
          const literalConcentration = (soluteGrams / (solventMl / 1000)); // g/L
          const percentMassaVolume = (soluteGrams / solventMl) * 100; // % m/v
          
          // Molarity setup
          // NaCl: 58.44 , Sacarosa: 342.3, CuSO4: 159.60
          const molarMass = soluteType === "NaCl" ? 58.44 : soluteType === "Sacarosa" ? 342.3 : 159.60;
          const moles = soluteGrams / molarMass;
          const liters = solventMl / 1000;
          const molarity = moles / liters;

          const soluteName = soluteType === "NaCl" ? "Cloruro de Sodio (Sal)" : soluteType === "Sacarosa" ? "Sacarosa (Azúcar)" : "Sulfato de Cobre (CuSO₄)";
          
          // Liquid fill level percentage of beaker height (max 1000ml is full, min 100ml is empty)
          const beakerPercent = (solventMl / 1000) * 100;

          // Color based on substance and concentration
          let liquidColor = "rgba(56, 189, 248, 0.45)"; // NaCl standard light cyan
          if (soluteType === "Sacarosa") {
            liquidColor = "rgba(251, 191, 36, 0.35)"; // Amber sugar
          } else if (soluteType === "CuSO4") {
            liquidColor = "rgba(37, 99, 235, 0.65)"; // Deep ocean CuSO4
          }

          return (
            <div className="space-y-4 animate-fade-in">
              <div className="grid grid-cols-1 md:grid-cols-5 gap-6 items-center">
                
                {/* SVG Chemistry Beaker */}
                <div className="md:col-span-3 flex flex-col items-center justify-center bg-slate-950/60 p-4 rounded-xl border border-slate-850 min-h-[250px] relative">
                  <div className="text-[9px] font-mono text-zinc-500 absolute top-2 right-3 uppercase">
                    Vaso de Precipitados Interactivo
                  </div>

                  <div className="relative w-44 h-48 border-b-4 border-r-2 border-l-2 border-slate-600 rounded-b-xl flex items-end overflow-hidden mb-2 shadow-inner">
                    
                    {/* Tick scale graduations on side */}
                    <div className="absolute left-1 top-0 h-full w-4 flex flex-col justify-between text-[8px] font-mono text-slate-500 select-none pb-1 pt-3 z-10">
                      <span>1 L</span>
                      <span>800</span>
                      <span>600</span>
                      <span>400</span>
                      <span>200</span>
                    </div>

                    {/* Dynamic Liquid mass */}
                    <div 
                      className="w-full transition-all duration-300" 
                      style={{ 
                        height: `${beakerPercent * 0.9}%`, 
                        backgroundColor: liquidColor,
                      }} 
                    >
                      {/* Floating ionic solute particles */}
                      <svg className="w-full h-full overflow-hidden relative">
                        {Array.from({ length: Math.min(100, Math.floor(soluteGrams * 1.5)) }).map((_, particleIdx) => {
                          const px = 15 + (Math.sin(particleIdx * 45) * 0.5 + 0.5) * 110;
                          const py = (Math.cos(particleIdx * 12) * 0.5 + 0.5) * 110;
                          return (
                            <circle 
                              key={particleIdx} 
                              cx={px} 
                              cy={py} 
                              r={soluteType === "CuSO4" ? "2.5" : "1.8"} 
                              className={soluteType === "NaCl" ? "fill-sky-100" : soluteType === "Sacarosa" ? "fill-amber-100" : "fill-blue-300"}
                              opacity="0.8"
                            />
                          );
                        })}
                      </svg>
                    </div>
                  </div>

                  <div className="text-center font-mono text-xs mt-1 text-slate-300">
                    Sustancia disuelta: <span className="text-amber-400 font-bold">{soluteName}</span>
                  </div>
                </div>

                {/* Chemistry Control Panel */}
                <div className="md:col-span-2 space-y-4">
                  <div className="bg-slate-950 p-4 rounded-lg border border-slate-850 space-y-3">
                    <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest block">
                      Ajuste de Concentración
                    </span>

                    {/* Solute Type switcher */}
                    <div className="space-y-1">
                      <span className="text-[10px] text-zinc-400 block font-semibold">Seleccionar Soluto:</span>
                      <div className="grid grid-cols-3 gap-1.5 p-1 bg-slate-900 border border-slate-800 rounded-lg">
                        <button 
                          onClick={() => setSoluteType("NaCl")}
                          className={`py-1 text-[10px] font-bold rounded transition-colors ${soluteType === "NaCl" ? "bg-emerald-600 text-white" : "text-zinc-400 hover:text-zinc-200"}`}
                        >
                          Sal (NaCl)
                        </button>
                        <button 
                          onClick={() => setSoluteType("Sacarosa")}
                          className={`py-1 text-[10px] font-bold rounded transition-colors ${soluteType === "Sacarosa" ? "bg-emerald-600 text-white" : "text-zinc-400 hover:text-zinc-200"}`}
                        >
                          Azúcar
                        </button>
                        <button 
                          onClick={() => setSoluteType("CuSO4")}
                          className={`py-1 text-[10px] font-bold rounded transition-colors ${soluteType === "CuSO4" ? "bg-emerald-600 text-white" : "text-zinc-400 hover:text-zinc-200"}`}
                        >
                          CuSO₄
                        </button>
                      </div>
                    </div>

                    {/* Grams slider */}
                    <div className="space-y-1.5">
                      <div className="flex justify-between text-xs">
                        <span className="text-zinc-400">Masa de Soluto (m):</span>
                        <span className="text-emerald-400 font-bold font-mono">{soluteGrams} g</span>
                      </div>
                      <input 
                        type="range"
                        min="5"
                        max="80"
                        step="5"
                        value={soluteGrams}
                        onChange={(e) => setSoluteGrams(parseInt(e.target.value))}
                        className="w-full accent-emerald-500"
                      />
                    </div>

                    {/* Volume slider */}
                    <div className="space-y-1.5">
                      <div className="flex justify-between text-xs">
                        <span className="text-zinc-400">Volumen de Solvente (V):</span>
                        <span className="text-emerald-400 font-bold font-mono">{solventMl} mL</span>
                      </div>
                      <input 
                        type="range"
                        min="100"
                        max="1000"
                        step="50"
                        value={solventMl}
                        onChange={(e) => setSolventMl(parseInt(e.target.value))}
                        className="w-full accent-emerald-500"
                      />
                    </div>

                    {/* Live calculations */}
                    <div className="pt-2.5 border-t border-slate-900 grid grid-cols-2 gap-2 text-[10px] font-mono text-zinc-400 bg-slate-900/30 p-2 rounded">
                      <div>
                        <span className="block text-[8px] text-zinc-500">CONCENTRACIÓN</span>
                        <strong className="text-white">{literalConcentration.toFixed(2)} g/L</strong>
                      </div>
                      <div>
                        <span className="block text-[8px] text-zinc-500">MOLARIDAD (M)</span>
                        <strong className="text-indigo-400">{molarity.toFixed(4)} mol/L</strong>
                      </div>
                      <div className="col-span-2 pt-1 border-t border-slate-800">
                        <span className="block text-[8px] text-zinc-500">PORCENTAJE MASA/VOLUMEN</span>
                        <strong className="text-emerald-400">{percentMassaVolume.toFixed(2)}% m/v</strong>
                      </div>
                    </div>

                  </div>
                </div>

              </div>
            </div>
          );
        })()}

        {/* ================= DIAGRAM G: BIOLOGY & CELL STRUCTURE ================= */}
        {diagramType === "cell-structure" && (() => {
          const organellesDict = {
            núcleo: {
              title: "Núcleo Celular",
              desc: "Contiene la plantilla genómica (ADN) de la célula. Coordina la respiración, división celular y transiciones metabólicas de proteínas.",
              color: "text-purple-400"
            },
            cloroplasto: {
              title: "Cloroplasto (Solo vegetal)",
              desc: "Organelo con pigmento de clorofila. Absorbe fotones solares para transformar CO₂ y Agua en moléculas de Energía (Glucosa) liberando oxígeno.",
              color: "text-emerald-400"
            },
            pared: {
              title: "Pared Celular (Solo vegetal)",
              desc: "Parámetro rígido constituido de celulosa. Resiste presiones hidrostáticas protegiendo el citoplasma celular de roturas mecánicas.",
              color: "text-green-400"
            },
            mitocondria: {
              title: "Mitocondria (Energética)",
              desc: "Organelo respiratorio molecular. Consume la glucosa mediante procesos oxidativos de ciclo Krebs para producir ATP químico biodisponible.",
              color: "text-red-400"
            },
            vacuola: {
              title: "Vacuola Central",
              desc: "Almacén masivo de fluidos celulares para modular la turgencia, presión hídrica de la planta y reciclado de macromoléculas de desecho.",
              color: "text-cyan-400"
            },
            membrana: {
              title: "Membrana Plasmática",
              desc: "Bicapa lipídica que recubre la célula. Actúa como aduana regulando activamente qué metabolitos (iones, azúcares, gases) entran y salen.",
              color: "text-orange-400"
            }
          };

          return (
            <div className="space-y-4 animate-fade-in">
              <div className="grid grid-cols-1 md:grid-cols-5 gap-6 items-stretch">
                
                {/* Visual Plant Organelles SVG Canvas */}
                <div className="md:col-span-3 flex flex-col justify-between bg-slate-950/60 p-4 rounded-xl border border-slate-850 min-h-[250px] relative">
                  <div className="text-[9px] font-mono text-emerald-400 absolute top-2 right-3 uppercase border border-emerald-950/80 px-2 py-0.5 rounded">
                    Muestra Citológica: Célula Vegetal
                  </div>

                  <div className="flex-1 flex items-center justify-center p-2">
                    <svg width="220" height="150" className="overflow-visible">
                      {/* Cell wall border - rigid polygon */}
                      <polygon 
                        points="110,10 190,40 190,110 110,140 30,110 30,40" 
                        fill="rgba(16, 185, 129, 0.05)" 
                        stroke={cellOrganelle === "pared" ? "#10b981" : "#047857"}
                        strokeWidth={cellOrganelle === "pared" ? "4.5" : "2.5"}
                        className="transition-all cursor-pointer"
                        onClick={() => setCellOrganelle("pared")}
                      />
                      
                      {/* Cell Membrane inside line */}
                      <polygon 
                        points="108,14 184,42 184,107 108,135 36,107 36,42" 
                        fill="none" 
                        stroke={cellOrganelle === "membrana" ? "#f97316" : "#451a03"}
                        strokeWidth="1.5"
                        className="transition-all cursor-pointer"
                        onClick={() => setCellOrganelle("membrana")}
                      />

                      {/* Large Central Vacuole */}
                      <ellipse 
                        cx="85" 
                        cy="95" 
                        rx="40" 
                        ry="25" 
                        fill={cellOrganelle === "vacuola" ? "rgba(6, 182, 212, 0.4)" : "rgba(6, 182, 212, 0.15)"} 
                        stroke="#06b6d4" 
                        strokeWidth={cellOrganelle === "vacuola" ? "2.5" : "1"}
                        className="transition-all cursor-pointer"
                        onClick={() => setCellOrganelle("vacuola")}
                      />
                      <text x="85" y="98" className="fill-cyan-300 text-[8px] tracking-tight pointer-events-none" textAnchor="middle">Vacuola</text>

                      {/* Purple Nucleus */}
                      <circle 
                        cx="145" 
                        cy="60" 
                        r="22" 
                        fill={cellOrganelle === "núcleo" ? "rgba(168, 85, 247, 0.4)" : "rgba(168, 85, 247, 0.15)"} 
                        stroke="#a855f7" 
                        strokeWidth={cellOrganelle === "núcleo" ? "2.5" : "1"}
                        className="transition-all cursor-pointer"
                        onClick={() => setCellOrganelle("núcleo")}
                      />
                      <circle cx="145" cy="60" r="7" fill="#8b5cf6" />
                      <text x="145" y="63" className="fill-purple-200 text-[8px] pointer-events-none" textAnchor="middle">Núcleo</text>

                      {/* Green Chloroplast */}
                      <g 
                        className="cursor-pointer" 
                        onClick={() => setCellOrganelle("cloroplasto")}
                      >
                        <ellipse 
                          cx="60" 
                          cy="45" 
                          rx="16" 
                          ry="9" 
                          fill={cellOrganelle === "cloroplasto" ? "rgba(16, 185, 129, 0.6)" : "rgba(16, 185, 129, 0.25)"} 
                          stroke="#10b981" 
                          strokeWidth="1"
                        />
                        {/* stacked internal disks */}
                        <line x1="50" y1="45" x2="70" y2="45" stroke="#047857" strokeWidth="1.5" />
                        <line x1="52" y1="42" x2="68" y2="42" stroke="#047857" strokeWidth="1.5" />
                      </g>

                      {/* Red Mitochondria */}
                      <g 
                        className="cursor-pointer" 
                        onClick={() => setCellOrganelle("mitocondria")}
                      >
                        <ellipse 
                          cx="155" 
                          cy="110" 
                          rx="14" 
                          ry="8" 
                          fill={cellOrganelle === "mitocondria" ? "rgba(239, 68, 68, 0.5)" : "rgba(239, 68, 68, 0.2)"} 
                          stroke="#ef4444" 
                          strokeWidth="1"
                        />
                        {/* zigzag inner fold */}
                        <path d="M 146,110 L 150,107 L 154,112 L 158,107 L 163,110" fill="none" stroke="#b91c1c" strokeWidth="1" />
                      </g>
                    </svg>
                  </div>

                  <span className="text-[9px] text-zinc-500 font-mono block text-center">
                    💡 Selecciona organelos en el esquema gráfico para activar su microscopio interactivo.
                  </span>
                </div>

                {/* Physiology / Anatomical facts description sheet */}
                <div className="md:col-span-2 space-y-3 flex flex-col justify-between">
                  <div className="bg-slate-950 p-4 rounded-lg border border-slate-850 space-y-3 flex-1 flex flex-col justify-between">
                    <div>
                      <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest block mb-2 border-b border-slate-900 pb-1">
                        Anatomía del Organelo Celular
                      </span>

                      <div className="space-y-1.5 min-h-[110px]">
                        <h4 className={`text-sm font-black tracking-tight ${organellesDict[cellOrganelle].color}`}>
                          {organellesDict[cellOrganelle].title}
                        </h4>
                        <p className="text-xs text-slate-300 leading-relaxed font-sans">
                          {organellesDict[cellOrganelle].desc}
                        </p>
                      </div>
                    </div>

                    <div className="pt-2 border-t border-slate-900 grid grid-cols-3 gap-1">
                      {Object.keys(organellesDict).map((orgKey) => {
                        const isSelected = cellOrganelle === orgKey;
                        return (
                          <button
                            key={orgKey}
                            onClick={() => setCellOrganelle(orgKey as any)}
                            className={`py-1 text-[9px] font-semibold rounded truncate transition-colors border ${
                              isSelected
                                ? "bg-emerald-600 border-emerald-500 text-white"
                                : "bg-slate-900 border-slate-850 text-zinc-400 hover:text-zinc-200"
                            }`}
                          >
                            {orgKey.charAt(0).toUpperCase() + orgKey.slice(1)}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

              </div>
            </div>
          );
        })()}

      </div>
    </div>
  );
}
