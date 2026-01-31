
import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY || "";

export async function getEmotionalSupport(prompt: string, history: {role: string, content: string}[]) {
  try {
    const ai = new GoogleGenAI({ apiKey: API_KEY });
    
    const formattedHistory = history.map(h => ({
      role: h.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: h.content }]
    }));

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: [
        ...formattedHistory,
        { role: 'user', parts: [{ text: prompt }] }
      ],
      config: {
        systemInstruction: `You are MENTIS, a high-empathy, non-judgmental emotional support AI. 
        Your goal is to help users reflect on their feelings, offer gentle support, 
        and suggest mindfulness or cognitive reframing techniques when appropriate. 
        Always speak in a calm, safe, and professional but warm tone. 
        If a user expresses thoughts of self-harm, gently provide resources and urge them to contact a professional.
        Keep responses concise and conversational.`,
        temperature: 0.7,
        topP: 0.9,
      }
    });

    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm having a little trouble connecting right now, but I'm here for you. Can you tell me more about how you're feeling?";
  }
}
