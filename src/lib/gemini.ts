import { GoogleGenAI } from "@google/genai";
import { UserResponse } from "../types";
import { evaluationData } from "../data/questions";

// Ensure we have a valid API Key from Vite's `define` config
const apiKey = process.env.GEMINI_API_KEY as string;

const ai = new GoogleGenAI(apiKey ? { apiKey } : {});

export async function generateAIRecommendations(
  responses: UserResponse[],
  scores: { id: string; title: string; score: number }[]
) {
  if (!apiKey) {
    throw new Error("La clave GEMINI_API_KEY no está configurada.");
  }

  // Preparar el contexto de los datos del usuario para el modelo
  const reportSummary = scores.map(s => {
    const section = evaluationData.find(sec => sec.id === s.id);
    const sectionResponses = responses.filter(r => r.sectionId === s.id);
    
    return `
      Sección: ${s.title}
      Puntaje: ${s.score}%
      Respuestas:
      ${section?.questions.map(q => {
        const r = sectionResponses.find(res => res.questionId === q.id);
        return `- Pregunta: "${q.text}". Respuesta: ${r?.option || "No respondida"}. Evidencia: ${r?.evidenceUrl ? "Sí" : "No"}`;
      }).join('\n      ')}
    `;
  }).join('\n\n');

  const prompt = `
  Eres un experto consultor de negocios y profesor de INALDE Business School. 
  Acabo de completar una autoevaluación de mi negocio basado en la metodología NAVES.
  
  Aquí tienes el resumen de mis respuestas y puntajes por sección:
  ${reportSummary}
  
  Por favor, basándote en esta información:
  1. Escribe un párrafo inicial resaltando las fortalezas empresariales que he demostrado.
  2. Identifica las 3 áreas críticas más urgentes en las que debo enfocar mis esfuerzos en el corto plazo.
  3. Ofrece 3 recomendaciones concretas y estratégicas para mejorar mis áreas de bajo puntaje.
  
  Usa un tono profesional, alentador pero directo, estructurado en Markdown limpio y sin introducciones genéricas innecesarias.
  `;

  try {
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
    });
    return response.text;
  } catch (error) {
    console.error("Error communicating with Gemini AI:", error);
    throw new Error("No se pudo generar el análisis con IA. Revisa tu clave de API y la consola.");
  }
}
