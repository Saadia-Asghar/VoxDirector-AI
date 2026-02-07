import { Router } from 'express';
import * as db from '../db.js';

const router = Router();

// List projects for a profile
router.get('/', (req, res) => {
  try {
    const profileId = req.query.profileId;
    if (!profileId) return res.status(400).json({ error: 'profileId query required' });
    const list = db.listProjects(profileId);
    res.json(list);
  } catch (err) {
    console.error('projects list', err);
    res.status(500).json({ error: err.message });
  }
});

// Sections and takes must be before /:id so they match first
router.get('/:projectId/sections', (req, res) => {
  try {
    const sections = db.listSections(req.params.projectId);
    const withTakes = sections.map((s) => ({ ...s, takes: db.listTakes(s.id) }));
    res.json(withTakes);
  } catch (err) {
    console.error('sections list', err);
    res.status(500).json({ error: err.message });
  }
});

router.post('/:projectId/sections', (req, res) => {
  try {
    const section = db.createSection(req.params.projectId, req.body);
    res.status(201).json(section);
  } catch (err) {
    console.error('section create', err);
    res.status(500).json({ error: err.message });
  }
});

router.patch('/:projectId/sections/:sectionId', (req, res) => {
  try {
    const section = db.updateSection(req.params.sectionId, req.body);
    if (!section) return res.status(404).json({ error: 'Section not found' });
    res.json(section);
  } catch (err) {
    console.error('section update', err);
    res.status(500).json({ error: err.message });
  }
});

router.delete('/:projectId/sections/:sectionId', (req, res) => {
  try {
    const result = db.deleteSection(req.params.sectionId);
    if (result.changes === 0) return res.status(404).json({ error: 'Section not found' });
    res.status(204).send();
  } catch (err) {
    console.error('section delete', err);
    res.status(500).json({ error: err.message });
  }
});

router.post('/:projectId/sections/:sectionId/takes', (req, res) => {
  try {
    const { style, audioData, timestamp } = req.body;
    const take = db.addTake(req.params.sectionId, {
      style: style || 'Neutral',
      audioData,
      timestamp: timestamp ?? Date.now(),
    });
    res.status(201).json(take);
  } catch (err) {
    console.error('take add', err);
    res.status(500).json({ error: err.message });
  }
});

router.get('/:id', (req, res) => {
  try {
    const project = db.getProject(req.params.id);
    if (!project) return res.status(404).json({ error: 'Project not found' });
    const sections = db.listSections(project.id);
    const sectionsWithTakes = sections.map((s) => {
      const takes = db.listTakes(s.id);
      return { ...s, takes };
    });
    res.json({ ...project, sections: sectionsWithTakes });
  } catch (err) {
    console.error('project get', err);
    res.status(500).json({ error: err.message });
  }
});

router.post('/', (req, res) => {
  try {
    const { profileId, title } = req.body;
    if (!profileId) return res.status(400).json({ error: 'profileId required' });
    const project = db.createProject(profileId, title || 'Untitled Project');
    res.status(201).json(project);
  } catch (err) {
    console.error('project create', err);
    res.status(500).json({ error: err.message });
  }
});

router.patch('/:id', (req, res) => {
  try {
    const project = db.updateProject(req.params.id, req.body);
    if (!project) return res.status(404).json({ error: 'Project not found' });
    res.json(project);
  } catch (err) {
    console.error('project update', err);
    res.status(500).json({ error: err.message });
  }
});

router.delete('/:id', (req, res) => {
  try {
    const result = db.deleteProject(req.params.id);
    if (result.changes === 0) return res.status(404).json({ error: 'Project not found' });
    res.status(204).send();
  } catch (err) {
    console.error('project delete', err);
    res.status(500).json({ error: err.message });
  }
});

export default router;
