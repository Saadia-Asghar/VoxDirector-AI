import Database from 'better-sqlite3';
import { fileURLToPath } from 'url';
import path from 'path';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dbPath = process.env.DB_PATH || path.join(__dirname, 'voxdirector.db');
const db = new Database(dbPath);

db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');

function init() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS profiles (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      fingerprint TEXT NOT NULL,
      traits TEXT NOT NULL,
      emotion_range TEXT NOT NULL,
      best_used_for TEXT NOT NULL,
      consistency_score REAL NOT NULL,
      tone_range TEXT NOT NULL,
      created_at INTEGER NOT NULL,
      updated_at INTEGER NOT NULL
    );

    CREATE TABLE IF NOT EXISTS projects (
      id TEXT PRIMARY KEY,
      profile_id TEXT NOT NULL,
      title TEXT NOT NULL DEFAULT 'Untitled Project',
      created_at INTEGER NOT NULL,
      updated_at INTEGER NOT NULL,
      FOREIGN KEY (profile_id) REFERENCES profiles(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS script_sections (
      id TEXT PRIMARY KEY,
      project_id TEXT NOT NULL,
      text TEXT NOT NULL DEFAULT '',
      emotion TEXT NOT NULL DEFAULT 'Neutral',
      speed REAL NOT NULL DEFAULT 1.0,
      pitch REAL NOT NULL DEFAULT 1.0,
      active_take_index INTEGER NOT NULL DEFAULT -1,
      sort_order INTEGER NOT NULL DEFAULT 0,
      created_at INTEGER NOT NULL,
      updated_at INTEGER NOT NULL,
      FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS audio_takes (
      id TEXT PRIMARY KEY,
      section_id TEXT NOT NULL,
      style TEXT NOT NULL,
      audio_data TEXT,
      timestamp INTEGER NOT NULL,
      created_at INTEGER NOT NULL,
      FOREIGN KEY (section_id) REFERENCES script_sections(id) ON DELETE CASCADE
    );

    CREATE INDEX IF NOT EXISTS idx_projects_profile ON projects(profile_id);
    CREATE INDEX IF NOT EXISTS idx_sections_project ON script_sections(project_id);
    CREATE INDEX IF NOT EXISTS idx_takes_section ON audio_takes(section_id);
  `);
}

// --- Profiles ---
export function listProfiles() {
  const rows = db.prepare('SELECT * FROM profiles ORDER BY updated_at DESC').all();
  return rows.map(rowToProfile);
}

export function getProfile(id) {
  const row = db.prepare('SELECT * FROM profiles WHERE id = ?').get(id);
  return row ? rowToProfile(row) : null;
}

export function createProfile(profile) {
  const now = Date.now();
  const id = profile.id || `prof_${now}_${Math.random().toString(36).slice(2, 9)}`;
  db.prepare(`
    INSERT INTO profiles (id, name, fingerprint, traits, emotion_range, best_used_for, consistency_score, tone_range, created_at, updated_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    id,
    profile.name,
    profile.fingerprint,
    JSON.stringify(profile.traits || []),
    profile.emotionRange || '',
    profile.bestUsedFor || '',
    profile.consistencyScore ?? 0,
    profile.toneRange || '',
    now,
    now
  );
  return getProfile(id);
}

export function updateProfile(id, updates) {
  const existing = getProfile(id);
  if (!existing) return null;
  const merged = { ...existing, ...updates };
  const now = Date.now();
  db.prepare(`
    UPDATE profiles SET name = ?, fingerprint = ?, traits = ?, emotion_range = ?, best_used_for = ?, consistency_score = ?, tone_range = ?, updated_at = ?
    WHERE id = ?
  `).run(
    merged.name,
    merged.fingerprint,
    JSON.stringify(merged.traits || []),
    merged.emotionRange || '',
    merged.bestUsedFor || '',
    merged.consistencyScore ?? 0,
    merged.toneRange || '',
    now,
    id
  );
  return getProfile(id);
}

export function deleteProfile(id) {
  return db.prepare('DELETE FROM profiles WHERE id = ?').run(id);
}

function rowToProfile(row) {
  return {
    id: row.id,
    name: row.name,
    fingerprint: row.fingerprint,
    traits: JSON.parse(row.traits || '[]'),
    emotionRange: row.emotion_range,
    bestUsedFor: row.best_used_for,
    consistencyScore: row.consistency_score,
    toneRange: row.tone_range,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

// --- Projects ---
export function listProjects(profileId) {
  const rows = db.prepare('SELECT * FROM projects WHERE profile_id = ? ORDER BY updated_at DESC').all(profileId);
  return rows.map(rowToProject);
}

export function getProject(id) {
  const row = db.prepare('SELECT * FROM projects WHERE id = ?').get(id);
  return row ? rowToProject(row) : null;
}

export function createProject(profileId, title = 'Untitled Project') {
  const now = Date.now();
  const id = `proj_${now}_${Math.random().toString(36).slice(2, 9)}`;
  db.prepare(`
    INSERT INTO projects (id, profile_id, title, created_at, updated_at)
    VALUES (?, ?, ?, ?, ?)
  `).run(id, profileId, title, now, now);
  return getProject(id);
}

export function updateProject(id, updates) {
  const existing = getProject(id);
  if (!existing) return null;
  const merged = { ...existing, ...updates };
  const now = Date.now();
  db.prepare(`
    UPDATE projects SET title = ?, updated_at = ? WHERE id = ?
  `).run(merged.title || existing.title, now, id);
  return getProject(id);
}

export function deleteProject(id) {
  return db.prepare('DELETE FROM projects WHERE id = ?').run(id);
}

function rowToProject(row) {
  return {
    id: row.id,
    profileId: row.profile_id,
    title: row.title,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

// --- Script sections ---
export function listSections(projectId) {
  const rows = db.prepare('SELECT * FROM script_sections WHERE project_id = ? ORDER BY sort_order, created_at').all(projectId);
  return rows.map(rowToSection);
}

export function getSection(id) {
  const row = db.prepare('SELECT * FROM script_sections WHERE id = ?').get(id);
  if (!row) return null;
  const section = rowToSection(row);
  section.takes = listTakes(id);
  return section;
}

export function createSection(projectId, data = {}) {
  const now = Date.now();
  const id = data.id || `sec_${now}_${Math.random().toString(36).slice(2, 9)}`;
  const maxOrder = db.prepare('SELECT COALESCE(MAX(sort_order), -1) + 1 AS next FROM script_sections WHERE project_id = ?').get(projectId);
  const sortOrder = data.sortOrder ?? maxOrder?.next ?? 0;
  db.prepare(`
    INSERT INTO script_sections (id, project_id, text, emotion, speed, pitch, active_take_index, sort_order, created_at, updated_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    id,
    projectId,
    data.text ?? '',
    data.emotion ?? 'Neutral',
    data.speed ?? 1.0,
    data.pitch ?? 1.0,
    data.activeTakeIndex ?? -1,
    sortOrder,
    now,
    now
  );
  return getSection(id);
}

export function updateSection(id, updates) {
  const existing = db.prepare('SELECT * FROM script_sections WHERE id = ?').get(id);
  if (!existing) return null;
  const now = Date.now();
  const text = updates.text !== undefined ? updates.text : existing.text;
  const emotion = updates.emotion !== undefined ? updates.emotion : existing.emotion;
  const speed = updates.speed !== undefined ? updates.speed : existing.speed;
  const pitch = updates.pitch !== undefined ? updates.pitch : existing.pitch;
  const activeTakeIndex = updates.activeTakeIndex !== undefined ? updates.activeTakeIndex : existing.active_take_index;
  db.prepare(`
    UPDATE script_sections SET text = ?, emotion = ?, speed = ?, pitch = ?, active_take_index = ?, updated_at = ?
    WHERE id = ?
  `).run(text, emotion, speed, pitch, activeTakeIndex, now, id);
  return getSection(id);
}

export function deleteSection(id) {
  return db.prepare('DELETE FROM script_sections WHERE id = ?').run(id);
}

function rowToSection(row) {
  return {
    id: row.id,
    projectId: row.project_id,
    text: row.text,
    emotion: row.emotion,
    speed: row.speed,
    pitch: row.pitch,
    activeTakeIndex: row.active_take_index,
    sortOrder: row.sort_order,
    takes: [],
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

// --- Audio takes ---
export function listTakes(sectionId) {
  const rows = db.prepare('SELECT * FROM audio_takes WHERE section_id = ? ORDER BY timestamp').all(sectionId);
  return rows.map(rowToTake);
}

export function addTake(sectionId, take) {
  const now = Date.now();
  const id = take.id || `take_${now}_${Math.random().toString(36).slice(2, 9)}`;
  db.prepare(`
    INSERT INTO audio_takes (id, section_id, style, audio_data, timestamp, created_at)
    VALUES (?, ?, ?, ?, ?, ?)
  `).run(id, sectionId, take.style || 'Neutral', take.audioData || null, take.timestamp ?? now, now);
  return { id, style: take.style, audioUrl: take.audioUrl, timestamp: take.timestamp ?? now };
}

function rowToTake(row) {
  return {
    id: row.id,
    style: row.style,
    audioUrl: row.audio_data ? `data:audio/pcm;base64,${row.audio_data}` : undefined,
    timestamp: row.timestamp,
  };
}

init();
export { db };
