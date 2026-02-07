
import { GoogleGenAI, Type, Modality } from "@google/genai";

// Updated GoogleGenAI initialization to use process.env.API_KEY directly
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const analyzeVoice = async (promptData: string) => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Analyze the following user voice capture session data and create a detailed professional voice profile. Return it as JSON.
    Data: ${promptData}
    
    Required JSON structure:
    {
      "name": "User Voice Clone",
      "fingerprint": "Unique hash ID",
      "traits": ["Warm", "Resonant", "Clear Enunciation"],
      "emotionRange": "Moderate to High",
      "bestUsedFor": "Audiobooks and Documentaries",
      "consistencyScore": 94,
      "toneRange": "Baritone"
    }`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING },
          fingerprint: { type: Type.STRING },
          traits: { type: Type.ARRAY, items: { type: Type.STRING } },
          emotionRange: { type: Type.STRING },
          bestUsedFor: { type: Type.STRING },
          consistencyScore: { type: Type.NUMBER },
          toneRange: { type: Type.STRING }
        }
      }
    }
  });
  
  return JSON.parse(response.text);
};

export const generateVoiceAudio = async (text: string, emotion: string, voiceName: string = 'Kore') => {
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash-preview-tts",
    contents: [{ parts: [{ text: `Speak in a ${emotion} manner: ${text}` }] }],
    config: {
      responseModalities: [Modality.AUDIO],
      speechConfig: {
        voiceConfig: {
          prebuiltVoiceConfig: { voiceName }
        }
      }
    }
  });
  
  return response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
};

export const translateScript = async (text: string, targetLang: string) => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Translate the following script text into ${targetLang}. Keep the emotional nuance and conversational tone intact.
    Text: "${text}"`
  });
  return response.text;
};

export const extractMeetingItems = async (transcript: string) => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Analyze this transcript and extract action items, key decisions, and a brief summary. Return as JSON.
    Transcript: "${transcript}"`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          items: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                type: { type: Type.STRING },
                content: { type: Type.STRING }
              }
            }
          }
        }
      }
    }
  });
  return JSON.parse(response.text).items;
};

export const suggestVoiceDirection = async (script: string) => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Act as a professional Voice Director. Review this script and suggest delivery notes.
    Script: "${script}"`
  });
  return response.text;
};
