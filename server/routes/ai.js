import { Router } from 'express';
import * as ai from '../ai.js';

const router = Router();

router.post('/analyze-voice', async (req, res) => {
  try {
    const { promptData } = req.body;
    if (!promptData) return res.status(400).json({ error: 'promptData required' });
    const profile = await ai.analyzeVoice(promptData);
    res.json(profile);
  } catch (err) {
    console.error('analyze-voice', err);
    res.status(err.message?.includes('not configured') ? 503 : 500).json({ error: err.message || 'Analysis failed' });
  }
});

router.post('/generate-audio', async (req, res) => {
  try {
    const { text, emotion, voiceName } = req.body;
    if (!text) return res.status(400).json({ error: 'text required' });
    const base64 = await ai.generateVoiceAudio(text, emotion || 'Neutral', voiceName || 'Kore');
    res.json({ data: base64 });
  } catch (err) {
    console.error('generate-audio', err);
    res.status(err.message?.includes('not configured') ? 503 : 500).json({ error: err.message || 'Generation failed' });
  }
});

router.post('/translate', async (req, res) => {
  try {
    const { text, targetLang } = req.body;
    if (!text || !targetLang) return res.status(400).json({ error: 'text and targetLang required' });
    const translated = await ai.translateScript(text, targetLang);
    res.json({ text: translated });
  } catch (err) {
    console.error('translate', err);
    res.status(err.message?.includes('not configured') ? 503 : 500).json({ error: err.message || 'Translation failed' });
  }
});

router.post('/meeting-items', async (req, res) => {
  try {
    const { transcript } = req.body;
    if (!transcript) return res.status(400).json({ error: 'transcript required' });
    const items = await ai.extractMeetingItems(transcript);
    res.json({ items });
  } catch (err) {
    console.error('meeting-items', err);
    res.status(err.message?.includes('not configured') ? 503 : 500).json({ error: err.message || 'Extraction failed' });
  }
});

router.post('/suggest-direction', async (req, res) => {
  try {
    const { script } = req.body;
    if (!script) return res.status(400).json({ error: 'script required' });
    const suggestion = await ai.suggestVoiceDirection(script);
    res.json({ text: suggestion });
  } catch (err) {
    console.error('suggest-direction', err);
    res.status(err.message?.includes('not configured') ? 503 : 500).json({ error: err.message || 'Suggestion failed' });
  }
});

export default router;
