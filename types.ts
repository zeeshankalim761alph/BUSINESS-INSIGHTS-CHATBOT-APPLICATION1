export enum Role {
  USER = 'user',
  MODEL = 'model'
}

export interface Message {
  id: string;
  role: Role;
  content: string;
  timestamp: number;
}

export interface BusinessProfile {
  industry: string;
  companySize: 'Startup' | 'SME' | 'Enterprise';
  targetMarket: string;
  challenges: string;
}

export enum Language {
  ENGLISH = 'English',
  URDU = 'Urdu'
}

export interface AppState {
  hasOnboarded: boolean;
  profile: BusinessProfile;
  messages: Message[];
  language: Language;
  isLoading: boolean;
}