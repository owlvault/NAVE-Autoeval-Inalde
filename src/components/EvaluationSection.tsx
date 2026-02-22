import React from "react";
import { motion } from "motion/react";
import { CheckCircle2, AlertCircle, XCircle, ArrowRight, Info, Link as LinkIcon, HelpCircle, ShieldCheck, ShieldAlert } from "lucide-react";
import { Section } from "../data/questions";
import { EvaluationOption, UserResponse } from "../types";

interface Props {
  section: Section;
  responses: UserResponse[];
  onResponse: (sectionId: string, questionId: number, option: EvaluationOption) => void;
  onEvidenceUpdate: (sectionId: string, questionId: number, evidenceUrl: string) => void;
  onNext: () => void;
}

const EvaluationSection: React.FC<Props> = ({ section, responses, onResponse, onEvidenceUpdate, onNext }) => {
  const progress = (responses.length / section.questions.length) * 100;
  const isComplete = responses.length === section.questions.length;

  const validateUrl = (url: string) => {
    if (!url) return { isValid: null, type: null };
    
    const driveRegex = /^https?:\/\/(drive|docs)\.google\.com\/.*$/;
    const dropboxRegex = /^https?:\/\/(www\.)?dropbox\.com\/.*$/;
    const onedriveRegex = /^https?:\/\/(onedrive\.live\.com|.*\.sharepoint\.com)\/.*$/;
    const genericRegex = /^(https?:\/\/)?([\da-z.-]+)\.([a-z.]{2,6})([/\w .-]*)*\/?$/;

    if (driveRegex.test(url)) return { isValid: true, type: "Google Drive" };
    if (dropboxRegex.test(url)) return { isValid: true, type: "Dropbox" };
    if (onedriveRegex.test(url)) return { isValid: true, type: "OneDrive/SharePoint" };
    if (genericRegex.test(url)) return { isValid: true, type: "URL Genérica" };
    
    return { isValid: false, type: null };
  };

  return (
    <div className="space-y-10">
      <header className="flex items-end justify-between border-b border-gray-100 pb-8">
        <div className="space-y-2">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-600">Sección de Evaluación</span>
          <h2 className="text-4xl font-extrabold text-[#003366]">{section.title}</h2>
        </div>
        <div className="text-right space-y-2">
          <span className="text-sm font-bold text-gray-400">{responses.length} de {section.questions.length} completadas</span>
          <div className="w-48 h-2 bg-gray-100 rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              className="h-full bg-blue-600"
            />
          </div>
        </div>
      </header>

      <div className="space-y-6">
        {section.questions.map((q, idx) => {
          const response = responses.find(r => r.questionId === q.id);
          const { isValid, type } = validateUrl(response?.evidenceUrl || "");
          
          return (
            <div key={q.id} className="bg-white rounded-3xl border border-gray-100 p-8 shadow-sm hover:shadow-md transition-all duration-300">
              <div className="flex items-start gap-6">
                <span className="text-2xl font-black text-gray-100 mt-1">{idx + 1}</span>
                <div className="flex-1 space-y-6">
                  <div className="flex items-start justify-between gap-4">
                    <p className="text-lg font-medium leading-relaxed text-gray-800">{q.text}</p>
                    <div className="relative group shrink-0 mt-1">
                      <button className="text-gray-300 hover:text-blue-500 transition-colors">
                        <HelpCircle size={20} />
                      </button>
                      <div className="absolute right-0 bottom-full mb-2 w-64 p-4 bg-[#003366] text-white text-xs rounded-2xl shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50 pointer-events-none">
                        <div className="font-bold mb-1 uppercase tracking-wider text-blue-300">Criterios de Evaluación</div>
                        <p className="leading-relaxed">{q.helpText}</p>
                        <div className="absolute -bottom-1 right-2 w-2 h-2 bg-[#003366] rotate-45"></div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex flex-wrap gap-3">
                    {[
                      { label: "Sí", icon: CheckCircle2, color: "hover:border-emerald-500 hover:bg-emerald-50 text-emerald-600", active: "bg-emerald-600 text-white border-emerald-600" },
                      { label: "Parcialmente", icon: AlertCircle, color: "hover:border-amber-500 hover:bg-amber-50 text-amber-600", active: "bg-amber-600 text-white border-amber-600" },
                      { label: "No", icon: XCircle, color: "hover:border-red-500 hover:bg-red-50 text-red-600", active: "bg-red-600 text-white border-red-600" }
                    ].map(opt => (
                      <button
                        key={opt.label}
                        onClick={() => onResponse(section.id, q.id, opt.label as EvaluationOption)}
                        className={`flex items-center px-6 py-3 rounded-2xl border-2 border-gray-100 font-bold transition-all duration-200 ${
                          response?.option === opt.label ? opt.active : `bg-white text-gray-400 ${opt.color}`
                        }`}
                      >
                        <opt.icon size={18} className="mr-2" />
                        {opt.label}
                      </button>
                    ))}
                  </div>

                  {/* Evidence Link Input */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-400 uppercase tracking-widest flex items-center">
                      <LinkIcon size={12} className="mr-1" />
                      Link de Evidencia (Drive, Dropbox, OneDrive, etc.)
                    </label>
                    <div className="flex gap-2">
                      <input 
                        type="url"
                        placeholder="https://..."
                        value={response?.evidenceUrl || ""}
                        onChange={(e) => onEvidenceUpdate(section.id, q.id, e.target.value)}
                        className={`flex-1 bg-gray-50 border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 transition-all ${
                          response?.evidenceUrl 
                            ? (isValid ? "border-emerald-200 focus:ring-emerald-500/20 focus:border-emerald-500" : "border-red-200 focus:ring-red-500/20 focus:border-red-500")
                            : "border-gray-100 focus:ring-blue-500/20 focus:border-blue-500"
                        }`}
                      />
                      {response?.evidenceUrl && (
                        <button 
                          onClick={() => {
                            const { isValid: v, type: t } = validateUrl(response.evidenceUrl || "");
                            if (v) {
                              alert(`El formato de la URL es válido (${t}).`);
                            } else {
                              alert("El formato de la URL NO es válido. Por favor, ingresa una URL completa (ej. https://...)");
                            }
                          }}
                          className={`flex items-center px-4 rounded-xl border font-bold text-xs uppercase tracking-wider transition-all ${
                            isValid ? "bg-emerald-50 border-emerald-100 text-emerald-600 hover:bg-emerald-100" : "bg-red-50 border-red-100 text-red-600 hover:bg-red-100"
                          }`}
                        >
                          {isValid ? (
                            <><ShieldCheck size={16} className="mr-1" /> {type}</>
                          ) : (
                            <><ShieldAlert size={16} className="mr-1" /> Inválido</>
                          )}
                        </button>
                      )}
                    </div>
                  </div>

                  {response && response.option !== "Sí" && (
                    <motion.div 
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      className="bg-blue-50/50 rounded-2xl p-6 border border-blue-100/50"
                    >
                      <div className="flex items-start gap-3">
                        <Info size={18} className="text-blue-600 mt-1 shrink-0" />
                        <div className="space-y-1">
                          <span className="text-xs font-bold uppercase tracking-wider text-blue-600">Recomendación Ampliada</span>
                          <p className="text-sm text-blue-900/80 leading-relaxed italic">{q.recommendation}</p>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </div>
                <div className="text-right">
                  <span className="text-xs font-bold text-gray-300 uppercase tracking-widest">Peso</span>
                  <div className="text-lg font-black text-gray-400">{q.weight}%</div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex justify-end pt-8">
        <button
          disabled={!isComplete}
          onClick={onNext}
          className={`flex items-center px-10 py-5 rounded-2xl font-bold transition-all duration-300 shadow-xl ${
            isComplete 
              ? "bg-[#003366] text-white hover:bg-blue-800 shadow-blue-900/20" 
              : "bg-gray-100 text-gray-400 cursor-not-allowed"
          }`}
        >
          Continuar a la Siguiente Sección
          <ArrowRight className="ml-2" size={20} />
        </button>
      </div>
    </div>
  );
};

export default EvaluationSection;
