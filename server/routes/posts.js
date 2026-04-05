const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const { getDb, save } = require('../db');

const storage = multer.diskStorage({
  destination: path.join(__dirname, '../uploads'),
  filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname))
});
const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => cb(null, file.mimetype.startsWith('image/'))
});

router.get('/', async (req, res) => {
  const db = await getDb();
  const result = db.exec('SELECT * FROM posts ORDER BY created_at DESC');
  if (!result.length) return res.json([]);
  const { columns, values } = result[0];
  res.json(values.map(row => Object.fromEntries(columns.map((c, i) => [c, row[i]]))));
});

router.post('/', upload.single('image'), async (req, res) => {
  const { caption } = req.body;
  if (!caption) return res.status(400).json({ error: '内容不能为空' });
  const image_url = req.file ? '/uploads/' + req.file.filename : null;
  const db = await getDb();
  db.run('INSERT INTO posts (caption, image_url) VALUES (?, ?)', [caption, image_url]);
  save();
  const r = db.exec('SELECT * FROM posts ORDER BY id DESC LIMIT 1');
  const { columns, values } = r[0];
  res.json(Object.fromEntries(columns.map((c, i) => [c, values[0][i]])));
});

router.post('/:id/like', async (req, res) => {
  const db = await getDb();
  db.run('UPDATE posts SET likes = likes + 1 WHERE id = ?', [req.params.id]);
  save();
  const r = db.exec('SELECT likes FROM posts WHERE id = ?', [req.params.id]);
  res.json({ likes: r[0].values[0][0] });
});

module.exports = router;
