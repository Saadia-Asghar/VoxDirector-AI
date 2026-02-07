/**
 * API service: when VITE_API_URL is set, all AI and DB calls go to the backend.
 * Otherwise AI uses local geminiService and data uses localStorage.
 */

const API_BASE = typeof import.meta !== 'undefined' && (import.meta as any).env?.VITE_API_URL?.replace(/\/$/, '');

function hasBackend(): boolean {
  return Boolean(API_BASE);
}

async function fetchApi<T>(
  path: string,
  options: RequestInit & { body?: object } = {}
): Promise<T> {
  if (!API_BASE) throw new Error('Backend not configured');
  const { body, ...rest } = options;
  const res = await fetch(`${API_BASE}${path}`, {
    ...rest,
    headers: { 'Content-Type': 'application/json', ...options.headers },
    body: body !== undefined ? JSON.stringify(body) : options.body,
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: res.statusText }));
    throw new Error((err as { error?: string }).error || res.statusText);
  }
  if (res.status === 204) return undefined as T;
  return res.json();
}

// --- AI (proxy to backend when available) ---

import {
  analyzeVoice as analyzeVoiceLocal,
  generateVoiceAudio as generateVoiceAudioLocal,
  translateScript as translateScriptLocal,
  extractMeetingItems as extractMeetingItemsLocal,
  suggestVoiceDirection as suggestVoiceDirectionLocal,
} from './geminiService';
import type { VoiceProfile } from '../types';

export async function analyzeVoice(promptData: string): Promise<VoiceProfile> {
  if (hasBackend()) {
    return fetchApi<VoiceProfile>('/api/ai/analyze-voice', { method: 'POST', body: { promptData } });
  }
  return analyzeVoiceLocal(promptData);
}

export async function generateVoiceAudio(
  text: string,
  emotion: string,
  voiceName?: string
): Promise<string | undefined> {
  if (hasBackend()) {
    const data = await fetchApi<{ data?: string }>('/api/ai/generate-audio', {
      method: 'POST',
      body: { text, emotion, voiceName },
    });
    return data?.data;
  }
  return generateVoiceAudioLocal(text, emotion, voiceName);
}

export async function translateScript(text: string, targetLang: string): Promise<string> {
  if (hasBackend()) {
    const data = await fetchApi<{ text: string }>('/api/ai/translate', {
      method: 'POST',
      body: { text, targetLang },
    });
    return data.text;
  }
  return translateScriptLocal(text, targetLang);
}

export async function extractMeetingItems(transcript: string): Promise<{ type: string; content: string }[]> {
  if (hasBackend()) {
    const data = await fetchApi<{ items: { type: string; content: string }[] }>('/api/ai/meeting-items', {
      method: 'POST',
      body: { transcript },
    });
    return data.items ?? [];
  }
  return extractMeetingItemsLocal(transcript);
}

export async function suggestVoiceDirection(script: string): Promise<string> {
  if (hasBackend()) {
    const data = await fetchApi<{ text: string }>('/api/ai/suggest-direction', {
      method: 'POST',
      body: { script },
    });
    return data.text;
  }
  return suggestVoiceDirectionLocal(script);
}

// --- Profiles ---

export interface ProfileRecord extends VoiceProfile {
  id?: string;
  createdAt?: number;
  updatedAt?: number;
}

export async function apiListProfiles(): Promise<ProfileRecord[]> {
  if (!hasBackend()) return [];
  return fetchApi<ProfileRecord[]>('/api/profiles');
}

export async function apiGetProfile(id: string): Promise<ProfileRecord | null> {
  if (!hasBackend()) return null;
  try {
    return await fetchApi<ProfileRecord>(`/api/profiles/${id}`);
  } catch {
    return null;
  }
}

export async function apiCreateProfile(profile: VoiceProfile): Promise<ProfileRecord | null> {
  if (!hasBackend()) return null;
  return fetchApi<ProfileRecord>('/api/profiles', { method: 'POST', body: profile });
}

export async function apiUpdateProfile(id: string, updates: Partial<VoiceProfile>): Promise<ProfileRecord | null> {
  if (!hasBackend()) return null;
  return fetchApi<ProfileRecord>(`/api/profiles/${id}`, { method: 'PATCH', body: updates });
}

export async function apiDeleteProfile(id: string): Promise<boolean> {
  if (!hasBackend()) return false;
  await fetchApi(`/api/profiles/${id}`, { method: 'DELETE' });
  return true;
}

// --- Projects & sections (for persistence) ---

export interface ProjectRecord {
  id: string;
  profileId: string;
  title: string;
  createdAt: number;
  updatedAt: number;
  sections?: ScriptSectionRecord[];
}

export interface ScriptSectionRecord {
  id: string;
  projectId: string;
  text: string;
  emotion: string;
  speed: number;
  pitch: number;
  activeTakeIndex: number;
  sortOrder: number;
  takes: { id: string; style: string; audioUrl?: string; timestamp: number }[];
}

export async function apiListProjects(profileId: string): Promise<ProjectRecord[]> {
  if (!hasBackend()) return [];
  return fetchApi<ProjectRecord[]>(`/api/projects?profileId=${encodeURIComponent(profileId)}`);
}

export async function apiGetProject(projectId: string): Promise<ProjectRecord | null> {
  if (!hasBackend()) return null;
  try {
    return await fetchApi<ProjectRecord>(`/api/projects/${projectId}`);
  } catch {
    return null;
  }
}

export async function apiCreateProject(profileId: string, title?: string): Promise<ProjectRecord | null> {
  if (!hasBackend()) return null;
  return fetchApi<ProjectRecord>('/api/projects', { method: 'POST', body: { profileId, title } });
}

export async function apiUpdateProject(projectId: string, updates: { title?: string }): Promise<ProjectRecord | null> {
  if (!hasBackend()) return null;
  return fetchApi<ProjectRecord>(`/api/projects/${projectId}`, { method: 'PATCH', body: updates });
}

export async function apiDeleteProject(projectId: string): Promise<boolean> {
  if (!hasBackend()) return false;
  await fetchApi(`/api/projects/${projectId}`, { method: 'DELETE' });
  return true;
}

export async function apiListSections(projectId: string): Promise<ScriptSectionRecord[]> {
  if (!hasBackend()) return [];
  return fetchApi<ScriptSectionRecord[]>(`/api/projects/${projectId}/sections`);
}

export async function apiCreateSection(
  projectId: string,
  data: Partial<ScriptSectionRecord>
): Promise<ScriptSectionRecord | null> {
  if (!hasBackend()) return null;
  return fetchApi<ScriptSectionRecord>(`/api/projects/${projectId}/sections`, { method: 'POST', body: data });
}

export async function apiUpdateSection(
  projectId: string,
  sectionId: string,
  updates: Partial<ScriptSectionRecord>
): Promise<ScriptSectionRecord | null> {
  if (!hasBackend()) return null;
  return fetchApi<ScriptSectionRecord>(`/api/projects/${projectId}/sections/${sectionId}`, {
    method: 'PATCH',
    body: updates,
  });
}

export async function apiAddTake(
  projectId: string,
  sectionId: string,
  take: { style: string; audioData?: string; timestamp?: number }
): Promise<{ id: string; style: string; audioUrl?: string; timestamp: number } | null> {
  if (!hasBackend()) return null;
  return fetchApi(`/api/projects/${projectId}/sections/${sectionId}/takes`, { method: 'POST', body: take });
}

export { hasBackend };
