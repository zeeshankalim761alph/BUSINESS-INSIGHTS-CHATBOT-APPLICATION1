import { GoogleGenAI } from "@google/genai";
import { Message, Role, BusinessProfile, Language } from '../types';
import { SYSTEM_INSTRUCTION_TEMPLATE } from '../constants';

const getAiClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    console.error("API_KEY is missing from environment variables.");
    throw new Error("API Key missing");
  }
  return new GoogleGenAI({ apiKey });
};

export const generateBusinessInsight = async (
  history: Message[],
  profile: BusinessProfile,
  language: Language
): Promise<string> => {
  const ai = getAiClient();
  
  // Convert internal message format to Gemini chat format
  // We only send the last few messages to save context window if needed, 
  // but usually sending all for context is better for a chat app.
  // We skip the last user message in 'history' if we assume the caller appends it before calling this,
  // but to be safe, we reconstruct the chat from the full history provided.
  
  // Filter out any potential empty messages or system notifications if we had them
  const validHistory = history.filter(m => m.content.trim() !== '');

  // The last message is the new prompt from the user
  const lastMessage = validHistory[validHistory.length - 1];
  const previousHistory = validHistory.slice(0, -1);

  const systemInstruction = SYSTEM_INSTRUCTION_TEMPLATE(profile, language);

  try {
    // We use generateContent for a single turn with history context manually managed 
    // OR we can use the chat API. The chat API is easier for maintaining history state.
    
    // However, to strictly follow the guidelines regarding "Stateless" or "Stateful" usage:
    // We'll initialize a chat session.
    
    const chat = ai.chats.create({
      model: 'gemini-3-flash-preview', // Excellent for text generation and reasoning
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.7, // Balanced creativity and precision
      },
      history: previousHistory.map(msg => ({
        role: msg.role === Role.USER ? 'user' : 'model',
        parts: [{ text: msg.content }],
      })),
    });

    const response = await chat.sendMessage({
      message: lastMessage.content
    });

    return response.text || "I apologize, but I couldn't generate an insight at this moment.";

  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I encountered an error while analyzing your request. Please try again.";
  }
};