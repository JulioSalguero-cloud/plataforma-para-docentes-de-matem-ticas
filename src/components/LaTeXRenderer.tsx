import React from "react";
import { Sigma, Info } from "lucide-react";
import katex from "katex";
import EducationalDiagram from "./EducationalDiagram";

interface LaTeXRendererProps {
  text: string;
}

export default function LaTeXRenderer({ text }: LaTeXRendererProps) {
  if (!text) return null;

  // Split content by block or inline LaTeX segments to render beautiful mathematical representations
  // Blocks: $$ equation $$
  // Inline: $ equation $

  const parts = text.split(/(\$\$[\s\S]*?\$\$|\$[\s\S]*?\$)/g);
  const isClassScript = text.length > 200 || text.includes("DESARROLLO") || text.includes("GUION") || text.includes("COLEGIO");

  return (
    <div className="space-y-3 leading-relaxed text-slate-700 font-sans">
      {isClassScript && (
        <EducationalDiagram title="Guion de Clase" content={text} />
      )}
      
      {parts.map((part, index) => {
        if (part.startsWith("$$") && part.endsWith("$$")) {
          // Block math formula
          const equation = part.slice(2, -2).trim();
          let html = "";
          try {
            html = katex.renderToString(equation, {
              displayMode: true,
              throwOnError: false,
            });
          } catch (e) {
            html = equation;
          }
          return (
            <div
              key={index}
              id={`math-block-${index}`}
              className="my-6 p-4 bg-slate-50 border-y-2 border-indigo-200 rounded-lg flex flex-col md:flex-row items-center justify-between gap-4 overflow-x-auto shadow-sm"
            >
              <div className="flex items-center gap-3">
                <span className="p-1.5 bg-indigo-50 text-indigo-600 rounded-md">
                  <Sigma className="w-5 h-5" />
                </span>
                <span className="text-xs font-mono text-slate-400">Expresión Matemática</span>
              </div>
              <div 
                className="text-slate-900 bg-white px-6 py-3 border border-slate-200 rounded text-center text-lg w-full md:w-auto selection:bg-indigo-100 overflow-x-auto"
                dangerouslySetInnerHTML={{ __html: html }}
              />
            </div>
          );
        } else if (part.startsWith("$") && part.endsWith("$")) {
          // Inline math formula
          const equation = part.slice(1, -1).trim();
          let html = "";
          try {
            html = katex.renderToString(equation, {
              displayMode: false,
              throwOnError: false,
            });
          } catch (e) {
            html = equation;
          }
          return (
            <span
              key={index}
              id={`math-inline-${index}`}
              className="mx-1 align-middle inline-block font-semibold text-slate-800"
              dangerouslySetInnerHTML={{ __html: html }}
            />
          );
        } else {
          // Standard text. Implement paragraph splitting and bold markdown parsing
          return (
            <span key={index} className="whitespace-pre-line">
              {renderFormattedText(part)}
            </span>
          );
        }
      })}
    </div>
  );
}

// Simple parser for standard markdown features within text pieces
function renderFormattedText(text: string) {
  // Let's handle bold text (**bold**) and bullet lists
  const lines = text.split("\n");
  
  return lines.map((line, lineIdx) => {
    const trimmed = line.trim();

    // Handle horizontal dividers
    if (trimmed === "---") {
      return <hr key={lineIdx} className="my-6 border-slate-200" />;
    }

    // Handle bullet lists
    if (trimmed.startsWith("- ") || trimmed.startsWith("* ")) {
      const content = trimmed.substring(2);
      return (
        <span key={lineIdx} className="block pl-5 relative before:content-['•'] before:absolute before:left-1 before:text-indigo-500 my-1.5 py-0.5 text-slate-600 font-sans text-sm">
          {parseBoldAndItalic(content)}
        </span>
      );
    }
    
    // Handle any number of hashes dynamically to strip the raw # completely
    if (trimmed.startsWith("#")) {
      const match = trimmed.match(/^(#+)\s*(.*)$/);
      if (match) {
        const hashes = match[1];
        const content = match[2];
        const level = hashes.length;

        if (level === 1) {
          return (
            <h2 key={lineIdx} className="text-xl font-extrabold text-slate-900 mt-6 mb-3 pb-1.5 border-b border-indigo-100 tracking-tight">
              {parseBoldAndItalic(content)}
            </h2>
          );
        } else if (level === 2) {
          return (
            <h3 key={lineIdx} className="text-lg font-bold text-slate-900 mt-5 mb-2 border-l-4 border-indigo-500 pl-3">
              {parseBoldAndItalic(content)}
            </h3>
          );
        } else if (level === 3) {
          return (
            <h4 key={lineIdx} className="text-base font-bold text-slate-800 mt-4 mb-2 flex items-center gap-1.5 border-b border-slate-100 pb-1">
              <span className="w-1.5 h-4 bg-indigo-500 rounded-full inline-block"></span>
              {parseBoldAndItalic(content)}
            </h4>
          );
        } else {
          return (
            <h5 key={lineIdx} className="text-xs font-bold text-indigo-700 bg-indigo-50 px-2.5 py-1 rounded inline-block my-2 tracking-wide uppercase">
              {parseBoldAndItalic(content)}
            </h5>
          );
        }
      }
    }

    // Standard paragraph with bottom margin
    return line ? (
      <p key={lineIdx} className="my-2.5 text-slate-650 leading-relaxed text-justify text-[13px] md:text-sm font-sans">
        {parseBoldAndItalic(line)}
      </p>
    ) : (
      <span key={lineIdx} className="block h-2"></span>
    );
  });
}

function parseBoldAndItalic(text: string): React.ReactNode[] | string {
  if (!text.includes("**") && !text.includes("💡") && !text.includes("⚠️")) {
    return text;
  }

  const parts = text.split(/(\*\*.*?\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      const boldContent = part.slice(2, -2);
      return <strong key={i} className="font-bold text-slate-900">{boldContent}</strong>;
    }
    // Simple custom icon prefix highlights
    if (part.includes("💡")) {
      return (
        <span key={i} className="inline-flex items-center gap-1 bg-amber-50 text-amber-800 px-2 py-0.5 rounded text-xs font-semibold border border-amber-150 my-1">
          💡 {part.replace("💡", "").trim()}
        </span>
      );
    }
    if (part.includes("⚠️")) {
      return (
        <span key={i} className="inline-flex items-center gap-1 bg-rose-50 text-rose-800 px-2 py-0.5 rounded text-xs font-semibold border border-rose-150 my-1">
          ⚠️ {part.replace("⚠️", "").trim()}
        </span>
      );
    }
    return part;
  });
}
