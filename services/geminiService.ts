
import { GoogleGenAI } from "@google/genai";
import { Flight, EmergencyEvent } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getOperationsInsight = async (flights: Flight[], emergencies: EmergencyEvent[]) => {
  try {
    const prompt = `
      Analyze current airport status:
      Flights: ${JSON.stringify(flights)}
      Active Emergencies: ${JSON.stringify(emergencies)}

      Provide a concise executive summary for airport officers including:
      1. Immediate priorities.
      2. Impact of emergencies on flight schedules.
      3. A recommendation for staff reallocation if needed.
      Keep it professional and action-oriented.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });

    return response.text || "Unable to generate analysis at this time.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Error connecting to AI analysis service.";
  }
};
