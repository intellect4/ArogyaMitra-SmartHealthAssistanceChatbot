export enum TriageLevel {
  HomeCare = 'home_care',
  SeeDoctor = 'see_doctor',
  Emergency = 'emergency',
}

export interface ArogyaMitraResponse {
  reply_text: string;
  summary: string;
  follow_up_questions: string[];
  possible_causes: string[];
  recommended_steps: string[];
  emergency_signs: string[];
  triage: TriageLevel;
  confidence: number;
  confidence_reason: string;
  speakable_phrases: string[];
  shareable_summary: string;
  tts_text: string;
  symptom_tags: string[];
  nearby_clinics_query: string;
  metadata: {
    language: string;
    timestamp_utc: string;
  };
}

export type Screen = 'splash' | 'getStarted' | 'home' | 'calendar' | 'chat' | 'messages' | 'account' | 'breathing' | 'scanReport' | 'firstAid' | 'medicationReminders';

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  image?: string; // base64 data URL
  structuredResponse?: ArogyaMitraResponse;
  isLoading?: boolean;
}