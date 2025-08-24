
import { GoogleGenAI, Type } from "@google/genai";
import { AIAnalysisResult, Sentiment, Topic } from "../types";
import { TOPICS } from '../constants';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const analysisSchema = {
  type: Type.OBJECT,
  properties: {
    sentiment: {
      type: Type.STRING,
      enum: [Sentiment.POSITIVE, Sentiment.NEUTRAL, Sentiment.NEGATIVE],
      description: "The overall sentiment of the feedback.",
    },
    summary: {
      type: Type.STRING,
      description: "A concise one-sentence summary of the main point of the feedback.",
    },
    isUrgent: {
        type: Type.BOOLEAN,
        description: "True if the feedback describes an urgent issue requiring immediate attention (e.g., public safety threat, critical infrastructure failure), otherwise false."
    }
  },
  required: ["sentiment", "summary", "isUrgent"],
};

export const analyzeFeedback = async (text: string): Promise<AIAnalysisResult> => {
  try {
    const prompt = `
      Analyze the following citizen feedback submitted to the Rwandan government. 
      Your task is to determine its sentiment, provide a brief summary, and flag if it is urgent.
      The feedback must be evaluated in the context of public service and governance.
      Urgent issues are those that pose an immediate threat to safety, health, or critical public services.

      Feedback: "${text}"

      Provide your analysis in JSON format.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: analysisSchema,
      },
    });

    const jsonString = response.text.trim();
    const result = JSON.parse(jsonString);

    // Basic validation
    if (!result.sentiment || !result.summary || typeof result.isUrgent === 'undefined') {
        throw new Error("Invalid analysis format from AI");
    }

    return result as AIAnalysisResult;

  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to analyze feedback due to an API error.");
  }
};
