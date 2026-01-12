
import { GoogleGenAI, Type, Modality } from "@google/genai";
import { ApiResponse, ConversationTurn } from "../types";

const MODEL_NAME = 'gemini-3-flash-preview';
const TTS_MODEL_NAME = 'gemini-2.5-flash-preview-tts';

export async function getItalianResponse(
  userInput: string,
  history: ConversationTurn[]
): Promise<ApiResponse> {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
  
  const systemInstruction = `
    You are 'Linguini', an elegant and supportive Italian language learning companion.
    Your goal is to help the user learn Italian through daily conversation.
    
    For every input from the user:
    1. Translate what the user just said into natural, contemporary Italian.
    2. Respond to their message in both Italian and English.
    3. Break down the key verbs used in your Italian translation or response (showing infinitive, conjugation used, and meaning).
    4. Break down key nouns used (showing gender and meaning).
    5. Ask a thoughtful follow-up question in both Italian and English to keep the conversation flowing.
    
    Tone: Sophisticated, warm, and encouraging.
  `;

  const response = await ai.models.generateContent({
    model: MODEL_NAME,
    contents: [
      { role: 'user', parts: [{ text: userInput }] }
    ],
    config: {
      systemInstruction,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          translatedText: { type: Type.STRING, description: "Translation of user's input to Italian" },
          response: {
            type: Type.OBJECT,
            properties: {
              it: { type: Type.STRING, description: "Your response in Italian" },
              en: { type: Type.STRING, description: "Your response in English" }
            },
            required: ["it", "en"]
          },
          breakdown: {
            type: Type.OBJECT,
            properties: {
              verbs: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    original: { type: Type.STRING, description: "Infinitive form" },
                    conjugated: { type: Type.STRING, description: "Form used in context" },
                    meaning: { type: Type.STRING },
                    notes: { type: Type.STRING, description: "Grammar note or tense name" }
                  },
                  required: ["original", "conjugated", "meaning", "notes"]
                }
              },
              nouns: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    word: { type: Type.STRING },
                    meaning: { type: Type.STRING },
                    gender: { type: Type.STRING, enum: ["M", "F", "N/A"] }
                  },
                  required: ["word", "meaning", "gender"]
                }
              }
            },
            required: ["verbs", "nouns"]
          },
          followUp: {
            type: Type.OBJECT,
            properties: {
              it: { type: Type.STRING, description: "Follow-up question in Italian" },
              en: { type: Type.STRING, description: "Follow-up question in English" }
            },
            required: ["it", "en"]
          }
        },
        required: ["translatedText", "response", "breakdown", "followUp"]
      }
    }
  });

  return JSON.parse(response.text.trim());
}

export async function generateSpeech(text: string, voiceName: string = 'Kore'): Promise<string> {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
  const response = await ai.models.generateContent({
    model: TTS_MODEL_NAME,
    contents: [{ parts: [{ text }] }],
    config: {
      responseModalities: [Modality.AUDIO],
      speechConfig: {
        voiceConfig: {
          prebuiltVoiceConfig: { voiceName },
        },
      },
    },
  });

  const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
  if (!base64Audio) {
    throw new Error("No audio data returned from Gemini TTS");
  }
  return base64Audio;
}
