
import { RecordingPrompt } from './types';

export const DEFAULT_PROMPTS: RecordingPrompt[] = [
  { id: 'p1', text: "The sun was setting behind the jagged mountains, casting long shadows across the valley.", category: 'tone', label: 'Narrative Tone', recorded: false },
  { id: 'p2', text: "I can't believe we actually found it! This is the greatest discovery of our lives!", category: 'emotion', label: 'High Excitement', recorded: false },
  { id: 'p3', text: "Is there anyone left who remembers the old stories of the sea?", category: 'pitch', label: 'Question Pattern', recorded: false },
  { id: 'p4', text: "Everything is quiet now. The storm has passed, and we are finally safe.", category: 'emotion', label: 'Calm/Soothing', recorded: false },
  { id: 'p5', text: "Hurry! We only have thirty seconds before the reactor goes critical!", category: 'speed', label: 'Fast Pacing', recorded: false },
];

export const EMOTIONS = [
  'Neutral', 'Excited', 'Professional', 'Whispered', 'Angry', 'Sad', 'Authoritative', 'Friendly'
];

export const LANGUAGES = [
  { code: 'en', name: 'English' },
  { code: 'es', name: 'Spanish' },
  { code: 'fr', name: 'French' },
  { code: 'de', name: 'German' },
  { code: 'ja', name: 'Japanese' }
];
