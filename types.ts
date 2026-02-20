
export enum Sentiment {
  POSITIVE = 'Positive',
  NEUTRAL = 'Neutral',
  NEGATIVE = 'Negative'
}

export enum RiskLevel {
  LOW = 'Low Risk',
  MEDIUM = 'Medium Risk',
  HIGH = 'High Risk'
}

export interface Review {
  id: string;
  customerName: string;
  date: string;
  text: string;
  sentiment?: Sentiment;
  themes?: string[];
  explanation?: string;
}

export interface CustomerData {
  id: string;
  name: string;
  orderFrequency: number; // orders per month
  avgOrderSize: number; // in units/cases
  lastPurchaseDate: string;
  complaintCount: number;
  priceSensitivity: 'Low' | 'Medium' | 'High';
  segment: 'Bar' | 'Hotel' | 'Cafe' | 'Event';
}

export interface ChurnPrediction {
  customerId: string;
  probability: number; // 0 to 100
  riskLevel: RiskLevel;
  drivers: string[];
  recommendations: string[];
}

export interface SentimentSummary {
  distribution: { name: string; value: number }[];
  topThemes: { theme: string; count: number }[];
  insights: string;
}
