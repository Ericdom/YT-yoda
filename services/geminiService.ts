
import { GoogleGenAI, Type } from "@google/genai";
import { SearchFilters, Song } from "../types";

const MODEL_NAME = 'gemini-3-flash-preview';

export const searchSongsWithGemini = async (
  query: string,
  filters: SearchFilters
): Promise<{ songs: Song[]; sources: { web: { uri: string; title: string } }[] }> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

  const aiInstruction = filters.searchAIOnly 
    ? "MANDATORY: You MUST only return songs created by AI models like Suno, Udio, or other generative AI platforms." 
    : "Include both human-created and AI-created music as appropriate.";
  
  const historyInstruction = filters.isYouTubeConnected
    ? "The user is connected. Prioritize finding songs that are typically found in a user's YouTube History or Liked Playlists based on common search patterns."
    : "Search across the general YouTube public database.";

  const durationInstruction = `CRITICAL CONSTRAINT: Only return songs with a duration that is GREATER THAN OR EQUAL TO ${filters.minDuration} minutes AND LESS THAN OR EQUAL TO ${filters.maxDuration} minutes. Any track outside this ${filters.minDuration}-${filters.maxDuration}m range MUST be excluded.`;

  const prompt = `
    Find songs on YouTube or YouTube Music based on this user request: "${query}".
    
    GUIDELINES:
    1. ${durationInstruction}
    2. ${aiInstruction}
    3. ${historyInstruction}
    
    For each song found, provide accurate metadata (Title, Artist, Duration, Video ID).
  `;

  try {
    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: [{ role: 'user', parts: [{ text: prompt }] }],
      config: {
        tools: [{ googleSearch: {} }],
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            songs: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING },
                  title: { type: Type.STRING },
                  artist: { type: Type.STRING },
                  duration: { type: Type.STRING, description: "Format: mm:ss" },
                  url: { type: Type.STRING },
                  isAI: { type: Type.BOOLEAN },
                  source: { type: Type.STRING, enum: ["YouTube", "YouTube Music"] }
                },
                required: ["id", "title", "url", "isAI", "duration"]
              }
            }
          }
        }
      },
    });

    const resultText = response.text || '{"songs": []}';
    let parsed;
    try {
      parsed = JSON.parse(resultText);
    } catch (e) {
      console.error("JSON Parse error:", e);
      parsed = { songs: [] };
    }
    
    const songs: Song[] = (parsed.songs || []).map((s: any) => ({
      ...s,
      thumbnail: `https://i.ytimg.com/vi/${s.id}/hqdefault.jpg`,
      source: s.source || 'YouTube'
    }));

    const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
    const sources = groundingChunks.filter((chunk: any) => chunk.web).map((chunk: any) => chunk);

    return { songs, sources };
  } catch (error) {
    console.error("Gemini Search Error:", error);
    return { songs: [], sources: [] };
  }
};
