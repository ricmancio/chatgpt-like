export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  createdAt?: Date;
}

export interface ChatConfig {
  model: string;
  maxTokens: number;
  temperature: number;
}
