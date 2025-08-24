
export enum Topic {
  HEALTH = "Health",
  EDUCATION = "Education",
  INFRASTRUCTURE = "Infrastructure",
  ENVIRONMENT = "Environment",
  ECONOMY = "Economy",
  SECURITY = "Security",
  GOVERNANCE = "Governance",
  OTHER = "Other",
}

export enum Sentiment {
  POSITIVE = "Positive",
  NEGATIVE = "Negative",
  NEUTRAL = "Neutral",
}

export interface Comment {
  id: string;
  author: string;
  text: string;
  timestamp: string;
}

export interface Feedback {
  id: string;
  author: string;
  content: string;
  topic: Topic;
  timestamp: string;
  upvotes: number;
  comments: Comment[];
  sentiment: Sentiment;
  summary: string;
  isUrgent: boolean;
  governmentResponse?: string;
}

export interface User {
  id: string;
  name: string;
}

export enum View {
  FEEDBACK_HUB = "FEEDBACK_HUB",
  DASHBOARD = "DASHBOARD",
}

export interface AIAnalysisResult {
    sentiment: Sentiment;
    summary: string;
    isUrgent: boolean;
}
