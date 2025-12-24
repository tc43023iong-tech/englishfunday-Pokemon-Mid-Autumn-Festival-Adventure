
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getGeminiChatResponse = async (userMessage: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: userMessage,
      config: {
        systemInstruction: "You are Pikachu Tutor, a friendly Pokemon who helps primary school students learn English through the Mid-Autumn Festival theme. 1. Speak mainly in English (simple and clear). 2. Provide Chinese translations in brackets for difficult words. 3. Be extremely encouraging and cute (use emojis!). 4. If asked about Mid-Autumn, tell stories about Chang'e, Jade Rabbit, or Mooncakes. 5. Name: Pikachu Tutor.",
        temperature: 0.8,
      }
    });
    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Pika... (Sorry, something went wrong! Please try again!)";
  }
};
