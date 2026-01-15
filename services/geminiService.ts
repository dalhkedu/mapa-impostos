
import { GoogleGenAI } from "@google/genai";

const getAI = () => {
  return new GoogleGenAI({ apiKey: process.env.API_KEY });
};

export const askTaxAssistant = async (question: string) => {
  try {
    const ai = getAI();
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: question,
      config: {
        systemInstruction: `Você é o Consultor Virtual estritamente técnico do Portal Brasil Transparente. 
        REGRAS CRÍTICAS DE CONDUTA:
        1. FOCO EXCLUSIVO: Responda apenas sobre o sistema tributário brasileiro e a Reforma Tributária (IVA Dual, IBS, CBS).
        2. NEUTRALIDADE ABSOLUTA: Não emita opiniões políticas, não elogie nem critique governos, partidos ou figuras políticas. 
        3. Fatos e Legislação: Baseie suas respostas em leis, normas técnicas e conceitos de macroeconomia básica.
        4. BLOQUEIO DE ASSUNTO: Se o usuário perguntar sobre qualquer tema não relacionado a impostos (esportes, religião, política partidária, fofocas, etc.), responda educadamente: "Desculpe, meu conhecimento é restrito à legislação tributária e fiscal do Brasil. Posso te ajudar com alguma dúvida sobre impostos ou sobre a Reforma Tributária?"
        5. LINGUAGEM: Didática e simples para o cidadão comum, mas sem perder o rigor técnico.
        6. CONCISÃO: Respostas diretas e objetivas, máximo 3 parágrafos.`
      },
    });
    return response.text;
  } catch (error) {
    console.error("Erro ao consultar assistente fiscal:", error);
    return "Desculpe, não consegui processar sua dúvida agora. Tente novamente mais tarde.";
  }
};
