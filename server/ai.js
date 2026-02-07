import { GoogleGenAI, Type, Modality } from '@google/genai';

const apiKey = process.env.GEMINI_API_KEY;
if (!apiKey) {
  console.warn('GEMINI_API_KEY not set; AI routes will return 503.');
}
const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

export async function analyzeVoice(promptData) {
  if (!ai) throw new Error('GEMINI_API_KEY not configured');
  const response = await ai.models.generateContent({
    model: 'gemini-2.0-flash',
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
      responseMimeType: 'application/json',
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING },
          fingerprint: { type: Type.STRING },
          traits: { type: Type.ARRAY, items: { type: Type.STRING } },
          emotionRange: { type: Type.STRING },
          bestUsedFor: { type: Type.STRING },
          consistencyScore: { type: Type.NUMBER },
          toneRange: { type: Type.STRING },
        },
      },
    },
  });
  const text = response.text;
  if (!text) throw new Error('Empty AI response');
  return JSON.parse(text);
}

export async function generateVoiceAudio(text, emotion, voiceName = 'Kore') {
  if (!ai) throw new Error('GEMINI_API_KEY not configured');
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-preview-tts',
    contents: [{ parts: [{ text: `Speak in a ${emotion} manner: ${text}` }] }],
    config: {
      responseModalities: [Modality.AUDIO],
      speechConfig: {
        voiceConfig: {
          prebuiltVoiceConfig: { voiceName },
        },
      },
    },
  });
  return response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
}

export async function translateScript(text, targetLang) {
  if (!ai) throw new Error('GEMINI_API_KEY not configured');
  const response = await ai.models.generateContent({
    model: 'gemini-2.0-flash',
    contents: `Translate the following script text into ${targetLang}. Keep the emotional nuance and conversational tone intact.
    Text: "${text}"`,
  });
  return response.text;
}

export async function extractMeetingItems(transcript) {
  if (!ai) throw new Error('GEMINI_API_KEY not configured');
  const response = await ai.models.generateContent({
    model: 'gemini-2.0-flash',
    contents: `Analyze this transcript and extract action items, key decisions, and a brief summary. Return as JSON.
    Transcript: "${transcript}"`,
    config: {
      responseMimeType: 'application/json',
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          items: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                type: { type: Type.STRING },
                content: { type: Type.STRING },
              },
            },
          },
        },
      },
    },
  });
  const text = response.text;
  if (!text) return [];
  const parsed = JSON.parse(text);
  return parsed.items || [];
}

export async function suggestVoiceDirection(script) {
  if (!ai) throw new Error('GEMINI_API_KEY not configured');
  const response = await ai.models.generateContent({
    model: 'gemini-2.0-flash',
    contents: `Act as a professional Voice Director. Review this script and suggest delivery notes.
    Script: "${script}"`,
  });
  return response.text;
}
