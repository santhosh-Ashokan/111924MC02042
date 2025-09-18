const express = require('express');
const { nanoid } = require('nanoid');
const { Low, JSONFile } = require('lowdb');
const cors = require('cors');
const path = require('path');

const app = express();
app.use(express.json());
app.use(cors());
const file = path.join(__dirname, 'db.json');
const adapter = new JSONFile(file);
const db = new Low(adapter);

async function initDB() {
  await db.read();
  db.data = db.data || { urls: [] };
  await db.write();
}

initDB();

app.post('/api/shorten', async (req, res) => {
  const { url, customCode } = req.body;
  if (!url || typeof url !== 'string') return res.status(400).json({ error: 'Invalid URL' });

  await db.read();
 
  let code = customCode && String(customCode).trim() ? String(customCode).trim() : nanoid(7);

  
  if (db.data.urls.find(u => u.code === code)) {
    return res.status(409).json({ error: 'Code already exists' });
  }

  const entry = { code, url, createdAt: new Date().toISOString(), clicks: 0 };
  db.data.urls.push(entry);
  await db.write();

  res.json({ shortUrl: `${req.protocol}://${req.get('host')}/${code}`, code });
});


app.get('/:code', async (req, res) => {
  const code = req.params.code;
  await db.read();
  const entry = db.data.urls.find(u => u.code === code);
  if (!entry) return res.status(404).send('Not found');

  entry.clicks = (entry.clicks || 0) + 1;
  await db.write();
  res.redirect(entry.url);
});


app.get('/api/list', async (req, res) => {
  await db.read();
  res.json(db.data.urls);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`URL shortener backend running on port ${PORT}`));
