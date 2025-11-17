import { GoogleGenAI, GenerateContentResponse, Type } from "@google/genai";
import { SYSTEM_PROMPT, RESPONSE_SCHEMA } from '../constants';
import { ArogyaMitraResponse } from "../types";

// FIX: Initialize GoogleGenAI with API_KEY from environment variables directly as per guidelines.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const fileToGenerativePart = (base64Data: string) => {
    const match = base64Data.match(/^data:(.+);base64,(.+)$/);
    if (!match) {
        throw new Error("Invalid base64 string");
    }
    const mimeType = match[1];
    const data = match[2];
    return {
        inlineData: {
            mimeType,
            data
        },
    };
};

export const getAIAssistantResponse = async (
  prompt: string,
  image?: string,
  language: string = 'en'
): Promise<ArogyaMitraResponse> => {
  try {
    const languageMap: { [key: string]: string } = {
        en: 'English',
        hi: 'Hindi',
        kn: 'Kannada'
    };
    const languageName = languageMap[language] || 'English';
    const enrichedPrompt = `(The user is communicating in ${languageName}. Please provide your entire response, including all JSON fields, in ${languageName}).\n\nUser query: "${prompt}"`;

    const model = 'gemini-2.5-flash';
    const parts = image
      ? [fileToGenerativePart(image), { text: enrichedPrompt }]
      : [{ text: enrichedPrompt }];
    
    const response: GenerateContentResponse = await ai.models.generateContent({
        model: model,
        contents: { parts: parts },
        config: {
            systemInstruction: SYSTEM_PROMPT,
            responseMimeType: 'application/json',
            responseSchema: RESPONSE_SCHEMA,
            temperature: 0.2,
        }
    });

    const jsonString = response.text.trim();
    const parsedJson = JSON.parse(jsonString);

    return parsedJson as ArogyaMitraResponse;

  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to get response from AI assistant.");
  }
};

export const getMoodAnalysis = async (base64Image: string): Promise<string> => {
  try {
    const model = 'gemini-2.5-flash';
    const prompt = "Analyze the facial expression in this image and describe the person's mood in one or two words (e.g., 'Looks Happy', 'Seems Tired'). Then, suggest one simple, positive action to enhance their mood. Respond in a short, friendly paragraph.";
    
    const imagePart = fileToGenerativePart(base64Image);

    const response = await ai.models.generateContent({
      model: model,
      contents: { parts: [imagePart, { text: prompt }] },
      config: {
        temperature: 0.3,
      }
    });

    return response.text;
  } catch (error) {
    console.error("Error during mood analysis:", error);
    throw new Error("Failed to analyze mood.");
  }
};

export const analyzeMedicalReport = async (base64Image: string): Promise<string> => {
  try {
    const model = 'gemini-2.5-flash';
    const prompt = `You are an AI assistant specialized in summarizing medical reports from images. Analyze the provided image of a medical document (like an ECG, lab report, or prescription). 
    
    Instructions:
    1.  Extract and list the key information and values clearly.
    2.  Provide a concise summary of the findings in simple, easy-to-understand language.
    3.  If you identify any values that seem outside of standard ranges, mention them cautiously.
    4.  **Crucially, end your response with this exact disclaimer:** "Disclaimer: I am an AI assistant and not a medical professional. This summary is for informational purposes only. Please consult a qualified doctor for any medical advice or diagnosis."
    
    Do not provide any diagnosis, treatment recommendations, or medical advice. Your sole purpose is to summarize the visible text and data in the report. If the image is unclear or not a medical report, state that you cannot analyze it.`;
    
    const imagePart = fileToGenerativePart(base64Image);

    const response = await ai.models.generateContent({
      model: model,
      contents: { parts: [imagePart, { text: prompt }] },
      config: {
        temperature: 0.1,
      }
    });

    return response.text;
  } catch (error) {
    console.error("Error during medical report analysis:", error);
    throw new Error("Failed to analyze the medical report.");
  }
};
