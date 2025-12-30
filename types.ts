export interface JournalEntryData {
  topic: string;
  groundingVoice: string;
  sensoryArchive: string;
  timestamp: string;
}

export interface SensoryDetail {
  action: string;
  object: string;
  measurement?: string;
  outcome: string;
}
