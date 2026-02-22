import { useState } from "react";
import { motion } from "motion/react";
import {
  Trophy,
  Download,
  Share2,
  CheckCircle2,
  AlertTriangle,
  Target,
  FileText,
  Loader2,
  Sparkles,
  Bot
} from "lucide-react";
import { evaluationData } from "../data/questions";
import { UserResponse } from "../types";
import { generateAIRecommendations } from "../lib/gemini";

interface Props {
  responses: UserResponse[];
}

export default function Results({ responses }: Props) {
  const [isSaving, setIsSaving] = useState(false);
  const [saveStatus, setSaveStatus] = useState<{ success?: boolean; error?: string; details?: string } | null>(null);
  const [isGeneratingAI, setIsGeneratingAI] = useState(false);
  const [aiFeedback, setAiFeedback] = useState<string | null>(null);
  const [aiError, setAiError] = useState<string | null>(null);

  const calculateScore = (sectionId: string) => {
    const section = evaluationData.find(s => s.id === sectionId);
    if (!section) return 0;

    const sectionResponses = responses.filter(r => r.sectionId === sectionId);
    const totalWeight = section.questions.reduce((acc, q) => acc + q.weight, 0);
    const earnedWeight = sectionResponses
      .filter(r => r.option === "Sí")
      .reduce((acc, r) => {
        const q = section.questions.find(q => q.id === r.questionId);
        return acc + (q?.weight || 0);
      }, 0);

    return Math.round((earnedWeight / totalWeight) * 100);
  };

  const scores = evaluationData.map(s => ({
    id: s.id,
    title: s.title,
    score: calculateScore(s.id)
  }));

  const totalAverage = Math.round(scores.reduce((acc, s) => acc + s.score, 0) / scores.length);

  const getLevel = (score: number) => {
    if (score >= 80) return { label: "Muy avanzado", color: "text-emerald-600", bg: "bg-emerald-50", border: "border-emerald-200", desc: "Plan sólido, listo para afinar." };
    if (score >= 50) return { label: "Avance significativo", color: "text-amber-600", bg: "bg-amber-50", border: "border-amber-200", desc: "Faltan áreas críticas." };
    return { label: "Fase inicial", color: "text-red-600", bg: "bg-red-50", border: "border-red-200", desc: "Requiere mayor desarrollo." };
  };

  const overallLevel = getLevel(totalAverage);

  const handleDownloadReport = () => {
    setIsSaving(true);
    setSaveStatus(null);

    const reportData = {
      titulo: "DIAGNÓSTICO NAVES - INALDE BUSINESS SCHOOL",
      fecha: new Date().toLocaleString(),
      puntajeGlobal: {
        porcentaje: totalAverage,
        nivel: overallLevel.label,
        descripcion: overallLevel.desc
      },
      desglosePorSeccion: scores.map(s => {
        const section = evaluationData.find(sec => sec.id === s.id);
        const sectionResponses = responses.filter(r => r.sectionId === s.id);

        return {
          seccion: s.title,
          puntaje: s.score,
          preguntas: section?.questions.map(q => {
            const r = sectionResponses.find(res => res.questionId === q.id);
            return {
              pregunta: q.text,
              respuesta: r?.option || "No respondida",
              evidencia: r?.evidenceUrl || null,
              recomendacion: r?.option !== "Sí" ? q.recommendation : null
            };
          })
        };
      })
    };

    try {
      const data = JSON.stringify(reportData, null, 2);
      const blob = new Blob([data], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `Diagnostico_NAVES_${new Date().toISOString().split('T')[0]}.json`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      setSaveStatus({ success: true });
    } catch (err) {
      setSaveStatus({ error: "Error al generar el archivo JSON" });
    } finally {
      setIsSaving(false);
    }
  };

  const handleGenerateAI = async () => {
    setIsGeneratingAI(true);
    setAiError(null);
    try {
      const feedback = await generateAIRecommendations(responses, scores);
      setAiFeedback(feedback);
    } catch (err: any) {
      setAiError(err.message || "Error desconocido al contactar a la Inteligencia Artificial.");
    } finally {
      setIsGeneratingAI(false);
    }
  };

  return (
    <div className="space-y-12">
      <header className="text-center space-y-4">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-blue-50 text-blue-600 rounded-3xl mb-4">
          <Trophy size={40} />
        </div>
        <h2 className="text-5xl font-black text-[#003366]">Tu Diagnóstico NAVES</h2>
        <p className="text-xl text-gray-500 max-w-2xl mx-auto">
          Has completado la autoevaluación. Aquí tienes un resumen de tu progreso actual y las áreas de mejora identificadas.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Overall Score Card */}
        <div className={`p-10 rounded-[2.5rem] border-2 ${overallLevel.border} ${overallLevel.bg} flex flex-col items-center text-center space-y-6 shadow-xl shadow-gray-200/50`}>
          <span className="text-xs font-bold uppercase tracking-widest text-gray-400">Puntaje Global Promedio</span>
          <div className="relative">
            <svg className="w-48 h-48 transform -rotate-90">
              <circle cx="96" cy="96" r="88" stroke="currentColor" strokeWidth="12" fill="transparent" className="text-gray-200/50" />
              <motion.circle
                cx="96" cy="96" r="88" stroke="currentColor" strokeWidth="12" fill="transparent"
                strokeDasharray={552.9}
                initial={{ strokeDashoffset: 552.9 }}
                animate={{ strokeDashoffset: 552.9 - (552.9 * totalAverage) / 100 }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                className={overallLevel.color}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className={`text-6xl font-black ${overallLevel.color}`}>{totalAverage}%</span>
            </div>
          </div>
          <div className="space-y-2">
            <h3 className={`text-2xl font-bold ${overallLevel.color}`}>{overallLevel.label}</h3>
            <p className="text-gray-600 font-medium">{overallLevel.desc}</p>
          </div>
        </div>

        {/* Action Card */}
        <div className="bg-[#003366] p-10 rounded-[2.5rem] text-white flex flex-col justify-between shadow-2xl shadow-blue-900/30">
          <div className="space-y-6">
            <div className="w-12 h-12 bg-blue-400/20 rounded-2xl flex items-center justify-center">
              <Download size={24} />
            </div>
            <h3 className="text-3xl font-bold">Descargar Diagnóstico</h3>
            <p className="text-blue-100 leading-relaxed">
              Exporta tu diagnóstico completo en formato de texto para revisarlo con tus profesores o equipo.
            </p>
          </div>

          <div className="space-y-4 mt-8">
            <button
              onClick={handleDownloadReport}
              disabled={isSaving}
              className="w-full bg-white text-[#003366] py-5 rounded-2xl font-bold flex items-center justify-center hover:bg-blue-50 transition-all shadow-lg disabled:opacity-50"
            >
              {isSaving ? (
                <>
                  <Loader2 className="animate-spin mr-2" size={20} />
                  Generando...
                </>
              ) : (
                <>
                  <FileText className="mr-2" size={20} />
                  Descargar Reporte (.json)
                </>
              )}
            </button>

            {saveStatus?.success && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center justify-center text-emerald-400 text-sm font-bold">
                <CheckCircle2 size={16} className="mr-2" />
                ¡Archivo guardado con éxito!
              </motion.div>
            )}
            {saveStatus?.error && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center justify-center text-red-400 text-sm font-bold space-y-1">
                <div className="flex items-center">
                  <AlertTriangle size={16} className="mr-2" />
                  {saveStatus.error}
                </div>
                {saveStatus.details && (
                  <span className="text-[10px] opacity-70 font-mono bg-red-500/10 px-2 py-1 rounded">
                    Detalle: {saveStatus.details}
                  </span>
                )}
              </motion.div>
            )}
          </div>
        </div>
      </div>

      {/* Section Breakdown */}
      <div className="space-y-6">
        <h3 className="text-2xl font-bold text-[#003366] flex items-center">
          <Target className="mr-3 text-blue-600" size={24} />
          Desglose por Sección
        </h3>
        <div className="grid grid-cols-1 gap-4">
          {scores.map(s => {
            const level = getLevel(s.score);
            return (
              <div key={s.id} className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm flex items-center gap-8">
                <div className="flex-1 space-y-4">
                  <div className="flex justify-between items-end">
                    <h4 className="font-bold text-lg">{s.title}</h4>
                    <div className="flex items-center gap-4">
                      <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                        {responses.filter(r => r.sectionId === s.id && r.evidenceUrl).length} evidencias
                      </span>
                      <span className={`text-sm font-black ${level.color}`}>{s.score}%</span>
                    </div>
                  </div>
                  <div className="w-full h-3 bg-gray-100 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${s.score}%` }}
                      className={`h-full ${level.color.replace('text', 'bg')}`}
                    />
                  </div>
                </div>
                <div className={`px-6 py-3 rounded-2xl ${level.bg} ${level.color} text-xs font-black uppercase tracking-widest border ${level.border}`}>
                  {level.label}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* AI Consulting Section */}
      <div className="bg-gradient-to-br from-indigo-50 to-purple-50 p-10 rounded-[2.5rem] border border-indigo-100 shadow-xl shadow-indigo-900/10">
        <div className="flex flex-col md:flex-row gap-8 items-start">
          <div className="flex-1 space-y-6">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-white text-indigo-600 rounded-2xl shadow-sm mb-2">
              <Bot size={32} />
            </div>
            <h3 className="text-3xl font-bold text-indigo-900 flex items-center">
              Consultor IA de INALDE
            </h3>
            <p className="text-indigo-800/80 leading-relaxed text-lg">
              Sintetiza tu diagnóstico y obtén recomendaciones estratégicas personalizadas mediante Inteligencia Artificial, evaluando tus fortalezas y debilidades.
            </p>

            {!aiFeedback && (
              <button
                onClick={handleGenerateAI}
                disabled={isGeneratingAI}
                className="bg-indigo-600 hover:bg-indigo-700 text-white py-4 px-8 rounded-2xl font-bold flex items-center justify-center transition-all shadow-lg disabled:opacity-50"
              >
                {isGeneratingAI ? (
                  <>
                    <Loader2 className="animate-spin mr-3" size={24} />
                    Analizando tu modelo de negocio...
                  </>
                ) : (
                  <>
                    <Sparkles className="mr-3" size={24} />
                    Generar Insights con IA
                  </>
                )}
              </button>
            )}

            {aiError && (
              <div className="p-4 bg-red-50 text-red-600 rounded-xl flex items-center border border-red-100 font-medium">
                <AlertTriangle size={20} className="mr-3" />
                {aiError}
              </div>
            )}
          </div>

          {/* AI Response Display */}
          {aiFeedback && (
            <div className="flex-[1.5] bg-white p-8 rounded-3xl border border-indigo-100 shadow-sm">
              <div className="prose prose-indigo max-w-none text-gray-700 space-y-4">
                {aiFeedback.split('\n').map((paragraph, index) => {
                  if (!paragraph.trim()) return null;
                  const isHeading = paragraph.startsWith('##') || paragraph.startsWith('**');
                  const isBullet = paragraph.startsWith('-') || paragraph.startsWith('*');

                  // Basic markdown rendering to avoid adding extra dependencies
                  const content = paragraph.replace(/[\*\#]/g, '').trim();

                  if (isHeading) {
                    return <h4 key={index} className="text-xl font-bold text-indigo-900 mt-6 mb-2">{content}</h4>;
                  }
                  if (isBullet) {
                    return <li key={index} className="ml-6 list-disc marker:text-indigo-500 mb-2">{content}</li>;
                  }
                  return <p key={index} className="mb-4 leading-relaxed">{content}</p>;
                })}
              </div>
              <div className="mt-8 pt-6 border-t border-indigo-50 flex justify-end">
                <button
                  onClick={() => setAiFeedback(null)}
                  className="text-sm font-medium text-indigo-500 hover:text-indigo-700"
                >
                  Ocultar análisis
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
