
import { GoogleGenAI, Type } from "@google/genai";
import { Sentiment, RiskLevel, Review, CustomerData, ChurnPrediction, SentimentSummary } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function analyzeSentiment(reviews: string[]): Promise<any> {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Analyze the following customer reviews for FruitFrost (a premium flavored ice cube brand). 
    For each review, classify the sentiment (Positive, Neutral, Negative), identify key themes (e.g., Hygiene, Taste, Pricing, Logistics, Storage), 
    and provide a brief 1-sentence business explanation. 
    
    Format the output as a JSON array of objects.
    
    Reviews:
    ${reviews.join('\n---\n')}
    `,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            id: { type: Type.STRING },
            sentiment: { type: Type.STRING, enum: Object.values(Sentiment) },
            themes: { type: Type.ARRAY, items: { type: Type.STRING } },
            explanation: { type: Type.STRING }
          },
          required: ["sentiment", "themes", "explanation"]
        }
      }
    }
  });

  return JSON.parse(response.text);
}

export async function predictChurn(customers: CustomerData[]): Promise<ChurnPrediction[]> {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Act as a churn prediction model for FruitFrost. 
    Analyze the following customer transaction data and predict churn probability (0-100), 
    assign a risk level (Low Risk, Medium Risk, High Risk), identify the top 3 churn drivers, 
    and provide 3 actionable retention recommendations per customer.
    
    Customer Data:
    ${JSON.stringify(customers)}
    
    Return a JSON array of predictions.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            customerId: { type: Type.STRING },
            probability: { type: Type.NUMBER },
            riskLevel: { type: Type.STRING, enum: Object.values(RiskLevel) },
            drivers: { type: Type.ARRAY, items: { type: Type.STRING } },
            recommendations: { type: Type.ARRAY, items: { type: Type.STRING } }
          },
          required: ["customerId", "probability", "riskLevel", "drivers", "recommendations"]
        }
      }
    }
  });

  return JSON.parse(response.text);
}

export async function generateBusinessSummary(sentimentData: any, churnData: any): Promise<string> {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Generate a high-level executive summary for the FruitFrost management team based on this data:
    Sentiment Analysis Summary: ${JSON.stringify(sentimentData)}
    Churn Analysis Summary: ${JSON.stringify(churnData)}
    
    The summary should be professional, decision-oriented, and highlight the most critical areas for immediate action. 
    Use clear business language. Maximum 3 paragraphs.`,
  });

  return response.text;
}
