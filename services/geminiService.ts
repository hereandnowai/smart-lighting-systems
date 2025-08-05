
import { GoogleGenAI, Type } from "@google/genai";
import type { Daylight } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const lightingSystemSchema = {
  type: Type.OBJECT,
  properties: {
    isOn: {
      type: Type.BOOLEAN,
      description: "Whether the light should be on or off."
    },
    brightness: {
      type: Type.INTEGER,
      description: "The brightness level from 0 to 100. Should be 0 if isOn is false."
    }
  },
  required: ["isOn", "brightness"]
};

export const getOptimalLighting = async (
  roomName: string,
  isOccupied: boolean,
  daylight: Daylight,
  userPrompt: string
): Promise<{ isOn: boolean; brightness: number }> => {
  const systemInstruction = `You are an AI assistant for a smart lighting system. Your task is to provide optimal lighting settings to save energy and enhance user comfort. Based on the provided context, return a JSON object matching the required schema. If the room is vacant, the light should always be off (isOn: false) unless the user prompt explicitly requests otherwise for reasons like security. Prioritize natural light when it is bright. Brightness should be 0 if isOn is false.`;

  const prompt = `
    Context:
    - Room: ${roomName}
    - Occupancy: ${isOccupied ? 'Occupied' : 'Vacant'}
    - Natural Daylight Level: ${daylight}
    - Current Time: ${new Date().toLocaleTimeString()}
    
    User Request: "${userPrompt}"

    Based on all of this information, determine the ideal light settings.
    `;

  try {
    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: {
            systemInstruction,
            responseMimeType: "application/json",
            responseSchema: lightingSystemSchema,
        }
    });

    const jsonString = response.text.trim();
    if (!jsonString) {
        throw new Error("API returned an empty response.");
    }

    const parsed = JSON.parse(jsonString);

    if (typeof parsed.isOn !== 'boolean' || typeof parsed.brightness !== 'number') {
        throw new Error("Invalid JSON structure received from API.");
    }
    
    // Ensure brightness is within range and consistent with isOn state
    parsed.brightness = Math.max(0, Math.min(100, parsed.brightness));
    if (!parsed.isOn) {
        parsed.brightness = 0;
    }

    return parsed;
  } catch (error) {
    console.error("Error fetching from Gemini API:", error);
    if (error instanceof Error && error.message.includes('429')) {
        throw new Error("API rate limit exceeded. Please try again later.");
    }
    throw new Error("Failed to get lighting suggestion from AI.");
  }
};
