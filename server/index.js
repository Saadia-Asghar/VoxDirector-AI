import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
const __dirname = path.dirname(fileURLToPath(import.meta.url));
// Load root .env.local (same as frontend) then .env
dotenv.config({ path: path.join(__dirname, '..', '.env.local') });
dotenv.config({ path: path.join(__dirname, '..', '.env') });
dotenv.config();
import express from 'express';
import cors from 'cors';
import aiRoutes from './routes/ai.js';
import profilesRoutes from './routes/profiles.js';
import projectsRoutes from './routes/projects.js';

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors({ origin: true, credentials: true }));
app.use(express.json({ limit: '10mb' }));

app.use('/api/ai', aiRoutes);
app.use('/api/profiles', profilesRoutes);
app.use('/api/projects', projectsRoutes);

app.get('/api/health', (req, res) => {
  res.json({ ok: true, db: 'sqlite' });
});

app.listen(PORT, () => {
  console.log(`VoxDirector API running at http://localhost:${PORT}`);
});
