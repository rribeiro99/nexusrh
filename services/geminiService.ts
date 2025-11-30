
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { Candidate, DashboardMetric } from "../types";

// Ensure API key is present; simplified check for this demo environment
const API_KEY = process.env.API_KEY || '';

const ai = new GoogleGenAI({ apiKey: API_KEY });

const GENERATION_CONFIG = {
  temperature: 0.7,
  topK: 40,
  topP: 0.95,
  maxOutputTokens: 1024,
};

export const GeminiService = {
  /**
   * Generates insights based on current dashboard metrics
   */
  async getDashboardInsights(metrics: DashboardMetric[]): Promise<string> {
    if (!API_KEY) return "Insights de IA indisponíveis: Chave de API ausente.";

    const metricsStr = metrics.map(m => `${m.label}: ${m.value} (Tendência: ${m.trend})`).join(', ');
    const prompt = `
      Você é um Analista de RH especialista. Com base nas seguintes métricas da empresa: ${metricsStr}, 
      forneça 3 recomendações estratégicas concisas e acionáveis para o Diretor de RH. 
      Responda EM PORTUGUÊS DO BRASIL. Formate como uma lista com marcadores. Mantenha o tom profissional e focado nos negócios.
    `;

    try {
      const response: GenerateContentResponse = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: GENERATION_CONFIG
      });
      return response.text || "Não foi possível gerar insights neste momento.";
    } catch (error) {
      console.error("Gemini API Error:", error);
      return "Erro ao conectar com o serviço de IA.";
    }
  },

  /**
   * Evaluates a candidate based on their profile data
   */
  async evaluateCandidate(candidate: Candidate): Promise<string> {
    if (!API_KEY) return "Avaliação por IA indisponível: Chave de API ausente.";

    const prompt = `
      Avalie o seguinte candidato para a vaga de ${candidate.role}:
      Nome: ${candidate.name}
      Departamento: ${candidate.department || 'N/A'}
      Experiência: ${candidate.experience} anos
      Habilidades: ${candidate.skills.join(', ')}
      Resumo: ${candidate.summary}

      Forneça uma breve avaliação de adequação (Pontos Fortes, Pontos Fracos) e uma sugestão de pergunta para entrevista para sondar os pontos fracos.
      Responda EM PORTUGUÊS DO BRASIL.
    `;

    try {
      const response: GenerateContentResponse = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: GENERATION_CONFIG
      });
      return response.text || "Não foi possível avaliar o candidato.";
    } catch (error) {
      console.error("Gemini API Error:", error);
      return "Erro ao avaliar o candidato.";
    }
  },

  /**
   * Extracts candidate data from a resume file (simulated for binary files, actual for text)
   */
  async extractCandidateData(file: File): Promise<any> {
    if (!API_KEY) return null;

    let textContent = '';
    
    // Simple check if it's a text file we can read
    if (file.type === 'text/plain' || file.name.endsWith('.txt') || file.name.endsWith('.md')) {
        textContent = await file.text();
    } else {
        // For PDF/Docs in this demo environment without pdf parsing libs,
        // we ask Gemini to hallucinate a realistic profile based on the filename/context
        // or just generate a high-quality mock.
        textContent = `Arquivo: ${file.name} (Simulação: Este é um currículo profissional. Por favor, extraia os dados como se tivesse lido o conteúdo completo).`;
    }

    const prompt = `
      Você é uma IA assistente de Recrutamento. Analise o "conteúdo" do currículo abaixo e extraia as informações em formato JSON estrito.
      
      Se o conteúdo for apenas um nome de arquivo, imagine um perfil realista e completo compatível com esse nome de arquivo (ex: "cv_joao_dev.pdf" -> Perfil de Desenvolvedor).
      
      Campos obrigatórios no JSON:
      - name (string)
      - role (string, cargo sugerido)
      - department (string, inferido do cargo, ex: 'Engenharia', 'Vendas', 'Marketing', 'RH', 'Produto')
      - experience (number, anos de experiência estimado)
      - skills (string, lista de habilidades separadas por vírgula)
      - summary (string, resumo profissional de até 300 caracteres)
      - email (string, email de contato fictício ou extraído)
      - phone (string, telefone de contato fictício ou extraído)

      Conteúdo do Currículo:
      ${textContent}

      Responda APENAS o JSON válido.
    `;

    try {
      const response: GenerateContentResponse = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: { ...GENERATION_CONFIG, responseMimeType: "application/json" }
      });
      
      const text = response.text || "{}";
      return JSON.parse(text);
    } catch (error) {
      console.error("Gemini Extraction Error:", error);
      return null;
    }
  },

  /**
   * General HR Assistant Chat
   */
  async chatWithHRBot(history: { role: string, text: string }[], newMessage: string): Promise<string> {
    if (!API_KEY) return "Não consigo responder agora (Chave de API ausente).";

    const context = history.map(h => `${h.role === 'user' ? 'Funcionário' : 'Bot RH'}: ${h.text}`).join('\n');
    const fullPrompt = `
      Sistema: Você é "Nexus", um assistente de RH prestativo e profissional para uma empresa. 
      Você ajuda os funcionários com políticas de licença, benefícios e dúvidas sobre o local de trabalho. 
      Seja educado, conciso e empático. Responda sempre em Português do Brasil.
      
      Histórico da Conversa:
      ${context}
      
      Funcionário: ${newMessage}
      Bot RH:
    `;

    try {
      const response: GenerateContentResponse = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: fullPrompt,
        config: GENERATION_CONFIG
      });
      return response.text || "Não entendi, pode repetir?";
    } catch (error) {
      console.error("Gemini API Error:", error);
      return "Desculpe, estou com problemas para conectar ao servidor.";
    }
  }
};
