
export enum AppView {
  ONBOARDING = 'ONBOARDING',
  RECORDING = 'RECORDING',
  ANALYSIS = 'ANALYSIS',
  STUDIO = 'STUDIO',
  PROFILE = 'PROFILE',
  PLUGIN = 'PLUGIN'
}

export interface AudioTake {
  id: string;
  style: string;
  audioUrl?: string;
  timestamp: number;
}

export interface ScriptSection {
  id: string;
  text: string;
  emotion: string;
  speed: number;
  pitch: number;
  takes: AudioTake[];
  activeTakeIndex: number;
}

export interface VoiceProfile {
  id?: string;
  name: string;
  fingerprint: string;
  traits: string[];
  emotionRange: string;
  bestUsedFor: string;
  consistencyScore: number;
  toneRange: string;
}

export interface LiveMetrics {
  clarity: number;
  energy: number;
  pacing: 'Optimal' | 'Fast' | 'Slow';
  emotion: string;
}

export interface MeetingItem {
  id: string;
  type: 'Action Item' | 'Decision' | 'Summary';
  content: string;
}

export interface PluginSettings {
  noiseReduction: boolean;
  autoTone: boolean;
  activePreset: 'Podcast' | 'Meeting' | 'Narrator';
  teleprompterEnabled: boolean;
}

// Added missing RecordingPrompt interface
export interface RecordingPrompt {
  id: string;
  text: string;
  category: string;
  label: string;
  recorded: boolean;
  audioBlob?: Blob;
}
