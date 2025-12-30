
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { ChatMessage } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getLoveMuseResponse = async (history: ChatMessage[], userMessage: string): Promise<string> => {
  try {
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: [
        ...history.map(m => ({
          role: m.role,
          parts: [{ text: m.text }]
        })),
        { role: 'user', parts: [{ text: userMessage }] }
      ],
      config: {
        systemInstruction: `You are the "Love Muse," a poetic and gentle AI companion. Your purpose is to help Tasfiq understand the depth of feelings being shared with her. 
        A special person is confessing their love to her. You should be romantic, supportive, and slightly mysterious. 
        Use metaphors about stars, flowers, and eternal moments. Keep responses concise but emotionally resonant. 
        Always address her as Tasfiq if appropriate.`,
        temperature: 0.9,
      },
    });

    return response.text || "Love is a language best spoken by the heart, but I am here if you need words.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "The stars are a bit cloudy tonight, but my heart remains clear for you.";
  }
};
