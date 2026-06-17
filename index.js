import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { getKrzStats, initDb, searchKrzData } from './db.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const port = Number.parseInt(process.env.PORT || '3000', 10);
const db = initDb();

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.get('/api/search', (req, res) => {
  const filters = {
    q: req.query.q,
    nip: req.query.nip,
    pesel: req.query.pesel,
    name: req.query.name,
    signature: req.query.signature,
    limit: req.query.limit
  };

  const results = searchKrzData(db, filters);

  res.json({
    total: results.length,
    filters,
    results
  });
});

app.get('/api/stats', (_req, res) => {
  res.json({
    tables: getKrzStats(db)
  });
});

app.get('/health', (_req, res) => {
  res.json({ ok: true });
});

app.get('*', (_req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(port, () => {
  console.log(`Local KRZ portal is running at http://localhost:${port}`);
});
