import { ArrowRight, BookOpen, Target, CheckCircle, TrendingUp, LayoutDashboard, PieChart, AlertCircle } from "lucide-react";
import { evaluationData } from "../data/questions";
import { UserResponse } from "../types";

interface Props {
  onStart: () => void;
  responses: UserResponse[];
  onNavigate: (tabId: string) => void;
}

export default function Home({ onStart, responses, onNavigate }: Props) {
  const getSectionProgress = (sectionId: string) => {
    const section = evaluationData.find(s => s.id === sectionId);
    if (!section) return 0;
    const sectionResponses = responses.filter(r => r.sectionId === sectionId);
    return Math.round((sectionResponses.length / section.questions.length) * 100);
  };

  const getSuggestions = () => {
    const suggestions = [];
    for (const section of evaluationData) {
      const progress = getSectionProgress(section.id);
      if (progress < 100) {
        suggestions.push({
          sectionId: section.id,
          title: section.title,
          message: progress === 0 ? "Comenzar evaluación" : `Completar el ${100 - progress}% restante`,
          priority: progress === 0 ? "Alta" : "Media"
        });
      }
    }
    return suggestions;
  };

  const suggestions = getSuggestions();
  const totalProgress = Math.round(
    (responses.length / evaluationData.reduce((acc, s) => acc + s.questions.length, 0)) * 100
  );

  return (
    <div className="space-y-12">
      <header className="space-y-4">
        <h1 className="text-5xl font-extrabold text-[#003366] tracking-tight leading-tight">
          Guía de Autoevaluación y <br />
          <span className="text-gray-400">Preparación para el Plan de Negocio</span>
        </h1>
        <p className="text-xl text-gray-500 max-w-2xl leading-relaxed">
          Este documento reúne tres herramientas diseñadas para apoyar a los participantes de NAVES en su proceso de preparación.
        </p>
      </header>

      {/* KPI Dashboard */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-3xl border border-gray-100 p-8 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-xl font-bold text-[#003366]">KPIs de Avance</h2>
            <div className="px-4 py-1 bg-blue-50 text-blue-600 rounded-full text-xs font-bold uppercase tracking-wider">
              Global: {totalProgress}%
            </div>
          </div>
          <div className="space-y-6">
            {evaluationData.map((section, index) => {
              const progress = getSectionProgress(section.id);
              return (
                <div key={section.id} className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2 text-gray-600 font-medium">
                      {index === 0 ? <LayoutDashboard size={16} /> : index === 1 ? <PieChart size={16} /> : <TrendingUp size={16} />}
                      {section.title}
                    </div>
                    <span className="font-bold text-[#003366]">{progress}%</span>
                  </div>
                  <div className="h-2 bg-gray-50 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-blue-600 transition-all duration-500"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-white rounded-3xl border border-gray-100 p-8 shadow-sm">
          <h2 className="text-xl font-bold text-[#003366] mb-6">Acciones Sugeridas</h2>
          <div className="space-y-4">
            {suggestions.length > 0 ? (
              suggestions.map((s, i) => (
                <button
                  key={i}
                  onClick={() => onNavigate(s.sectionId)}
                  className="w-full text-left p-4 rounded-2xl border border-gray-50 hover:border-blue-100 hover:bg-blue-50/30 transition-all group"
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-bold text-blue-600 uppercase tracking-wider">{s.title}</span>
                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase ${s.priority === "Alta" ? "bg-red-50 text-red-600" : "bg-amber-50 text-amber-600"
                      }`}>
                      {s.priority}
                    </span>
                  </div>
                  <p className="text-sm font-medium text-gray-700 group-hover:text-[#003366]">{s.message}</p>
                </button>
              ))
            ) : (
              <div className="flex flex-col items-center justify-center h-full py-8 text-center">
                <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mb-4">
                  <CheckCircle size={24} />
                </div>
                <p className="text-sm text-gray-500 font-medium">¡Evaluación completada!</p>
                <button
                  onClick={() => onNavigate("results")}
                  className="mt-4 text-xs font-bold text-blue-600 uppercase tracking-widest hover:underline"
                >
                  Ver Reporte Final
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="p-8 bg-white rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
          <div className={`w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-6`}>
            <BookOpen size={24} />
          </div>
          <h3 className="text-lg font-bold mb-2">Business Plan</h3>
          <p className="text-sm text-gray-500 leading-relaxed">Evaluación integral de la estructura del negocio.</p>
        </div>
        <div className="p-8 bg-white rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
          <div className={`w-12 h-12 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center mb-6`}>
            <Target size={24} />
          </div>
          <h3 className="text-lg font-bold mb-2">NAVES Finanzas</h3>
          <p className="text-sm text-gray-500 leading-relaxed">Análisis detallado del modelo financiero y proyecciones.</p>
        </div>
        <div className="p-8 bg-white rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
          <div className={`w-12 h-12 bg-orange-50 text-orange-600 rounded-2xl flex items-center justify-center mb-6`}>
            <CheckCircle size={24} />
          </div>
          <h3 className="text-lg font-bold mb-2">Plan Comercial</h3>
          <p className="text-sm text-gray-500 leading-relaxed">Estrategia de mercado, competencia y ventas.</p>
        </div>
      </div>

      <section className="bg-[#003366] text-white p-12 rounded-[2.5rem] shadow-2xl shadow-blue-900/20 relative overflow-hidden">
        <div className="relative z-10 space-y-6">
          <h2 className="text-3xl font-bold">Instrucciones de Uso</h2>
          <ul className="space-y-4 text-blue-100">
            <li className="flex items-start">
              <span className="w-6 h-6 bg-blue-400/20 rounded-full flex items-center justify-center mr-3 mt-1 text-xs font-bold">1</span>
              <span>Lee cada pregunta con calma y verifica si la respuesta está sustentada en tu documento principal.</span>
            </li>
            <li className="flex items-start">
              <span className="w-6 h-6 bg-blue-400/20 rounded-full flex items-center justify-center mr-3 mt-1 text-xs font-bold">2</span>
              <span>Selecciona tu respuesta: <b>Sí</b> (incorporado), <b>Parcialmente</b> (incompleto) o <b>No</b> (sin avances).</span>
            </li>
            <li className="flex items-start">
              <span className="w-6 h-6 bg-blue-400/20 rounded-full flex items-center justify-center mr-3 mt-1 text-xs font-bold">3</span>
              <span>Solo las respuestas <b>"Sí"</b> suman al puntaje total.</span>
            </li>
          </ul>
          <button
            onClick={onStart}
            className="mt-8 bg-white text-[#003366] px-8 py-4 rounded-2xl font-bold flex items-center hover:bg-blue-50 transition-colors group"
          >
            {responses.length > 0 ? "Continuar Evaluación" : "Comenzar Evaluación"}
            <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
          </button>
        </div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full -mr-24 -mt-24 blur-3xl" />
      </section>
    </div>
  );
}
