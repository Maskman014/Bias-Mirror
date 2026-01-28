
import { GoogleGenAI, Type } from "@google/genai";
import { UserAnswer, AnalysisResult } from "../types";
import { QUESTIONS } from "../constants";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const analyzeThinkingPatterns = async (answers: UserAnswer[]): Promise<AnalysisResult> => {
  // Map questions to their text for context
  const fullContext = answers.map(a => {
    const q = QUESTIONS.find(q => q.id === a.questionId);
    return `Question: ${q?.text}\nAnswer: ${a.answer}\nConfidence: ${a.confidence}/5\nCategory: ${q?.category}`;
  }).join('\n\n');

  const prompt = `
    Analyze the following user responses to a psychological questionnaire. 
    Focus on reflecting HOW they think, not WHAT they think.
    Identify cognitive biases, decision-making styles, logical contradictions, and framing patterns.
    
    User Responses:
    ${fullContext}
  `;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          biasProfile: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING },
                description: { type: Type.STRING },
                level: { type: Type.NUMBER }
              },
              required: ["name", "description", "level"]
            }
          },
          decisionStyle: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                trait: { type: Type.STRING },
                score: { type: Type.NUMBER }
              },
              required: ["trait", "score"]
            }
          },
          contradictions: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          },
          framingInsights: { type: Type.STRING },
          blindSpots: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING },
                explanation: { type: Type.STRING },
                suggestion: { type: Type.STRING }
              },
              required: ["title", "explanation", "suggestion"]
            }
          },
          summary: { type: Type.STRING }
        },
        required: ["biasProfile", "decisionStyle", "contradictions", "framingInsights", "blindSpots", "summary"]
      },
      systemInstruction: "You are a world-class cognitive psychologist and data analyst. Your goal is to provide deep, objective insights into a user's thinking architecture based on their answers. Be insightful, encouraging, yet critically honest about their potential biases."
    }
  });

  const resultStr = response.text;
  if (!resultStr) throw new Error("No response from AI");
  
  return JSON.parse(resultStr);
};
