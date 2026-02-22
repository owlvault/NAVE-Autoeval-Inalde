import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  ChevronRight,
  LayoutDashboard,
  PieChart,
  TrendingUp,
  Home as HomeIcon,
  Save,
  Upload,
  Download,
  Menu,
  X
} from "lucide-react";
import { evaluationData } from "./data/questions";
import { EvaluationOption, UserResponse } from "./types";
import Home from "./components/Home";
import EvaluationSection from "./components/EvaluationSection";
import Results from "./components/Results";

export default function App() {
  const [activeTab, setActiveTab] = useState("home");
  const [responses, setResponses] = useState<UserResponse[]>([]);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const handleSaveLocal = () => {
    const data = JSON.stringify(responses, null, 2);
    const blob = new Blob([data], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `Avance_NAVES_${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleLoadLocal = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const content = e.target?.result as string;
        const loadedResponses = JSON.parse(content);
        if (Array.isArray(loadedResponses)) {
          setResponses(loadedResponses);
          alert("Avance cargado exitosamente");
        }
      } catch (err) {
        alert("Error al cargar el archivo. Asegúrate de que sea un archivo válido de avance NAVES.");
      }
    };
    reader.readAsText(file);
  };

  const handleResponse = (sectionId: string, questionId: number, option: EvaluationOption) => {
    setResponses(prev => {
      const existing = prev.find(r => r.sectionId === sectionId && r.questionId === questionId);
      const filtered = prev.filter(r => !(r.sectionId === sectionId && r.questionId === questionId));
      return [...filtered, { sectionId, questionId, option, evidenceUrl: existing?.evidenceUrl }];
    });
  };

  const handleEvidenceUpdate = (sectionId: string, questionId: number, evidenceUrl: string) => {
    setResponses(prev => {
      const existing = prev.find(r => r.sectionId === sectionId && r.questionId === questionId);
      if (!existing) return prev; // Don't allow evidence without an option selected first, or we can allow it?
      // Actually, let's allow it even if no option is selected yet.
      const filtered = prev.filter(r => !(r.sectionId === sectionId && r.questionId === questionId));
      return [...filtered, { ...existing, sectionId, questionId, evidenceUrl }];
    });
  };

  const tabs = [
    { id: "home", label: "Inicio", icon: HomeIcon },
    ...evaluationData.map(s => ({ id: s.id, label: s.title, icon: s.id === "finanzas" ? PieChart : s.id === "business-plan" ? LayoutDashboard : TrendingUp })),
    { id: "results", label: "Resultados y Guardado", icon: Save }
  ];

  return (
    <div className="flex h-screen bg-[#F8F9FA] text-[#1A1A1A] font-sans overflow-hidden">
      {/* Sidebar */}
      <motion.aside
        initial={false}
        animate={{ width: isSidebarOpen ? 280 : 80 }}
        className="bg-white border-r border-gray-200 flex flex-col z-20"
      >
        <div className="p-6 flex items-center justify-between border-bottom border-gray-100">
          {isSidebarOpen && (
            <div className="flex flex-col">
              <span className="text-xl font-bold tracking-tight text-[#003366]">INALDE</span>
              <span className="text-[10px] uppercase tracking-widest text-gray-400 font-semibold">Business School</span>
            </div>
          )}
          <button
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`w-full flex items-center p-3 rounded-xl transition-all duration-200 ${activeTab === tab.id
                  ? "bg-[#003366] text-white shadow-lg shadow-blue-900/20"
                  : "text-gray-500 hover:bg-gray-50 hover:text-[#003366]"
                }`}
            >
              <tab.icon size={20} className={isSidebarOpen ? "mr-3" : "mx-auto"} />
              {isSidebarOpen && <span className="text-sm font-medium">{tab.label}</span>}
              {isSidebarOpen && activeTab === tab.id && (
                <motion.div layoutId="active-pill" className="ml-auto">
                  <ChevronRight size={16} />
                </motion.div>
              )}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-gray-100 space-y-2">
          <button
            onClick={handleSaveLocal}
            className="w-full flex items-center p-3 text-blue-600 hover:bg-blue-50 rounded-xl transition-colors"
          >
            <Download size={20} className={isSidebarOpen ? "mr-3" : "mx-auto"} />
            {isSidebarOpen && <span className="text-sm font-medium">Guardar Avance</span>}
          </button>

          <label className="w-full flex items-center p-3 text-emerald-600 hover:bg-emerald-50 rounded-xl transition-colors cursor-pointer">
            <Upload size={20} className={isSidebarOpen ? "mr-3" : "mx-auto"} />
            {isSidebarOpen && <span className="text-sm font-medium">Cargar Avance</span>}
            <input
              type="file"
              accept=".json"
              onChange={handleLoadLocal}
              className="hidden"
            />
          </label>
        </div>
      </motion.aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto relative">
        <div className="max-w-5xl mx-auto px-8 py-12">
          <div key={activeTab}>
            {activeTab === "home" && <Home onStart={() => setActiveTab("business-plan")} responses={responses} onNavigate={setActiveTab} />}

            {evaluationData.map(section => (
              activeTab === section.id && (
                <EvaluationSection
                  key={section.id}
                  section={section}
                  responses={responses.filter(r => r.sectionId === section.id)}
                  onResponse={handleResponse}
                  onEvidenceUpdate={handleEvidenceUpdate}
                  onNext={() => {
                    const currentIndex = tabs.findIndex(t => t.id === section.id);
                    setActiveTab(tabs[currentIndex + 1].id);
                  }}
                />
              )
            ))}

            {activeTab === "results" && (
              <Results
                responses={responses}
              />
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
