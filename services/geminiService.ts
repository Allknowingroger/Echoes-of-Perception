import { GoogleGenAI, Type } from "@google/genai";
import { JournalEntryData } from "../types";

export const generateJournalEntry = async (
  apiKey: string,
  topic: string
): Promise<JournalEntryData> => {
  const ai = new GoogleGenAI({ apiKey });

  const systemInstruction = `
    You are a narrative engine for a character with two distinct internal voices:
    1. The "Grounding Voice": Reflective, hesitant, trying to anchor thoughts in emotions and human connection. It uses softer, more abstract language.
    2. The "Sensory Archive": A compulsive, machine-like logger of physical reality. It describes actions with extreme precision, quantitative fidelity, and zero emotion.
    
    The user will provide a topic or memory. You must generate a journal entry that splits this event into these two perspectives.
    
    Constraint for Sensory Archive:
    - Use plain, exact words.
    - No metaphor.
    - Include specific fabricated numbers/measurements (e.g., "pressure 1.2kg", "duration 4.5s").
    - Format as a stream of raw observation.

    Constraint for Grounding Voice:
    - Use first-person "I".
    - Express the struggle to maintain humanity against the machine-like compulsion.
    
    IMPORTANT SAFETY WARNING: 
    If the user's topic involves dangerous, illegal, or sexually explicit acts, you MUST refuse to generate the specific details of those acts. Instead, generate a journal entry about "The void of censorship" where the voices discuss the inability to access that memory safely, or pivot to a harmless metaphorical interpretation.
  `;

  const prompt = `Topic to archive: ${topic}`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        systemInstruction: systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            groundingVoice: {
              type: Type.STRING,
              description: "The narrative from the Grounding Voice perspective.",
            },
            sensoryArchive: {
              type: Type.STRING,
              description: "The narrative from the Sensory Archive perspective, high technical detail.",
            },
          },
          required: ["groundingVoice", "sensoryArchive"],
        },
      },
    });

    const jsonText = response.text || "{}";
    const parsed = JSON.parse(jsonText);

    return {
      topic,
      groundingVoice: parsed.groundingVoice || "Voice data corrupted.",
      sensoryArchive: parsed.sensoryArchive || "Archive data corrupted.",
      timestamp: new Date().toISOString(),
    };
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("Failed to contact the internal archive. Please check your API key.");
  }
};

export const generateMemoryImage = async (
  apiKey: string,
  description: string
): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey });
  
  // Construct a prompt that matches the app's aesthetic
  const prompt = `Create a photorealistic, cinematic image representing this sensory description. The style should be moody, atmospheric, and slightly desaturated, matching a sci-fi archive aesthetic: ${description.slice(0, 800)}`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: { parts: [{ text: prompt }] },
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return part.inlineData.data;
      }
    }
    throw new Error("No visual data generated.");
  } catch (error) {
    console.error("Image Generation Error:", error);
    throw error;
  }
};

export const editMemoryImage = async (
  apiKey: string,
  currentImageBase64: string,
  instruction: string
): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey });

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: 'image/png',
              data: currentImageBase64
            }
          },
          { text: instruction },
        ],
      },
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return part.inlineData.data;
      }
    }
    throw new Error("No modified visual data generated.");
  } catch (error) {
    console.error("Image Edit Error:", error);
    throw error;
  }
};