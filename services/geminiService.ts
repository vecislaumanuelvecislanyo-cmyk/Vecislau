
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function generateSportsAnalysis(topic: string) {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Gera uma análise técnica curta, moderna e executiva (estilo Apple News) sobre o seguinte tópico desportivo: ${topic}. Foca em dados e perspetiva de futuro. Máximo 150 palavras. Linguagem em Português de Angola.`,
    });
    return response.text || "Não foi possível gerar a análise neste momento.";
  } catch (error) {
    console.error("Error generating analysis:", error);
    return "Erro ao carregar análise premium.";
  }
}
