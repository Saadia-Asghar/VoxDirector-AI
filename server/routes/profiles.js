import { Router } from 'express';
import * as db from '../db.js';

const router = Router();

router.get('/', (req, res) => {
  try {
    const list = db.listProfiles();
    res.json(list);
  } catch (err) {
    console.error('profiles list', err);
    res.status(500).json({ error: err.message });
  }
});

router.get('/:id', (req, res) => {
  try {
    const profile = db.getProfile(req.params.id);
    if (!profile) return res.status(404).json({ error: 'Profile not found' });
    res.json(profile);
  } catch (err) {
    console.error('profile get', err);
    res.status(500).json({ error: err.message });
  }
});

router.post('/', (req, res) => {
  try {
    const body = req.body;
    if (!body.name || !body.fingerprint) return res.status(400).json({ error: 'name and fingerprint required' });
    const profile = db.createProfile({
      name: body.name,
      fingerprint: body.fingerprint,
      traits: body.traits,
      emotionRange: body.emotionRange,
      bestUsedFor: body.bestUsedFor,
      consistencyScore: body.consistencyScore,
      toneRange: body.toneRange,
    });
    res.status(201).json(profile);
  } catch (err) {
    console.error('profile create', err);
    res.status(500).json({ error: err.message });
  }
});

router.patch('/:id', (req, res) => {
  try {
    const profile = db.updateProfile(req.params.id, req.body);
    if (!profile) return res.status(404).json({ error: 'Profile not found' });
    res.json(profile);
  } catch (err) {
    console.error('profile update', err);
    res.status(500).json({ error: err.message });
  }
});

router.delete('/:id', (req, res) => {
  try {
    const result = db.deleteProfile(req.params.id);
    if (result.changes === 0) return res.status(404).json({ error: 'Profile not found' });
    res.status(204).send();
  } catch (err) {
    console.error('profile delete', err);
    res.status(500).json({ error: err.message });
  }
});

export default router;
