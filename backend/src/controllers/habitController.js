// src/controllers/habitController.js
const db = require('../db');
const { habitSchema, trackSchema, habitUpdateSchema } = require('../utils/validators');

async function createHabit(req, res) {
  const { error, value } = habitSchema.validate(req.body);
  if (error) return res.status(400).json({ error: error.message });

  const { title, description, category, frequency, status, start_date } = value;
  const userId = req.userId;

  const result = await db.query(
    `INSERT INTO habits (user_id, title, description, category, frequency, status, start_date)
     VALUES ($1, $2, $3, $4, $5, $6, $7)
     RETURNING *`,
    [userId, title, description || null, category || null, JSON.stringify(frequency || {}), status || 'active', start_date]
  );

  res.status(201).json(result.rows[0]);
}

async function listHabits(req, res) {
  const userId = req.userId;
  const result = await db.query('SELECT * FROM habits WHERE user_id = $1 ORDER BY created_at DESC', [userId]);
  res.json(result.rows);
}

async function getHabit(req, res) {
  const userId = req.userId;
  const id = parseInt(req.params.id, 10);
  const result = await db.query('SELECT * FROM habits WHERE id = $1 AND user_id = $2', [id, userId]);
  if (!result.rows.length) return res.status(404).json({ error: 'Hábito não encontrado' });
  res.json(result.rows[0]);
}

async function updateHabit(req, res) {
  const { error, value } = habitUpdateSchema.validate(req.body);
  if (error) return res.status(400).json({ error: error.message });

  const userId = req.userId;
  const id = parseInt(req.params.id, 10);

  const existing = await db.query('SELECT * FROM habits WHERE id = $1 AND user_id = $2', [id, userId]);
  if (!existing.rows.length) return res.status(404).json({ error: 'Hábito não encontrado' });

  const fields = [];
  const params = [];
  let idx = 1;
  for (const key of ['title', 'description', 'category', 'frequency', 'status', 'start_date']) {
    if (value[key] !== undefined) {
      fields.push(`${key} = $${idx}`);
      params.push(key === 'frequency' ? JSON.stringify(value[key]) : value[key]);
      idx++;
    }
  }
  if (!fields.length) return res.status(400).json({ error: 'Nada para atualizar' });

  params.push(id, userId); // $idx, $idx+1
  const query = `UPDATE habits SET ${fields.join(', ')} WHERE id = $${idx} AND user_id = $${idx + 1} RETURNING *`;
  const updated = await db.query(query, params);
  res.json(updated.rows[0]);
}

async function deleteHabit(req, res) {
  const userId = req.userId;
  const id = parseInt(req.params.id, 10);
  await db.query('DELETE FROM habits WHERE id = $1 AND user_id = $2', [id, userId]);
  res.json({ ok: true });
}

async function trackHabit(req, res) {
  const { error, value } = trackSchema.validate(req.body);
  if (error) return res.status(400).json({ error: error.message });

  const userId = req.userId;
  const habitId = parseInt(req.params.id, 10);
  const { date, completed } = value;

  // ensure habit belongs to user
  const h = await db.query('SELECT id FROM habits WHERE id = $1 AND user_id = $2', [habitId, userId]);
  if (!h.rows.length) return res.status(404).json({ error: 'Hábito não encontrado' });

  const d = date; // YYYY-MM-DD expected
  // upsert style: try insert, if conflict update
  const upsert = await db.query(
    `INSERT INTO habit_tracking (habit_id, date, completed)
     VALUES ($1, $2, $3)
     ON CONFLICT (habit_id, date) DO UPDATE SET completed = EXCLUDED.completed
     RETURNING *`,
    [habitId, d, completed]
  );

  res.json(upsert.rows[0]);
}

async function getTrack(req, res) {
  const userId = req.userId;
  const habitId = parseInt(req.params.id, 10);
  const date = req.params.date; // expect YYYY-MM-DD

  const h = await db.query('SELECT id FROM habits WHERE id = $1 AND user_id = $2', [habitId, userId]);
  if (!h.rows.length) return res.status(404).json({ error: 'Hábito não encontrado' });

  const q = await db.query('SELECT * FROM habit_tracking WHERE habit_id = $1 AND date = $2', [habitId, date]);
  if (!q.rows.length) return res.status(404).json({ error: 'Registro não encontrado' });

  res.json(q.rows[0]);
}

module.exports = {
  createHabit,
  listHabits,
  getHabit,
  updateHabit,
  deleteHabit,
  trackHabit,
  getTrack
};
