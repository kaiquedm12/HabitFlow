// src/controllers/dashboardController.js
const db = require('../db');

/**
 * overview:
 * - taxa de conclusão por hábito (percentual)
 * - hábitos mais cumpridos
 */
async function overview(req, res) {
  const userId = req.userId;

  // 1) para cada hábito do usuário: total dias rastreados, completados, percentual
  const statsQuery = await db.query(`
    SELECT
      h.id as habit_id,
      h.title,
      h.category,
      COUNT(ht.*) FILTER (WHERE ht.date IS NOT NULL) as total_records,
      COUNT(ht.*) FILTER (WHERE ht.completed = true) as completed_count,
      CASE WHEN COUNT(ht.*) = 0 THEN 0
        ELSE ROUND(100.0 * COUNT(ht.*) FILTER (WHERE ht.completed = true) / NULLIF(COUNT(ht.*),0),2)
      END as completion_percent
    FROM habits h
    LEFT JOIN habit_tracking ht ON ht.habit_id = h.id
    WHERE h.user_id = $1
    GROUP BY h.id, h.title, h.category
    ORDER BY completion_percent DESC
    LIMIT 50
  `, [userId]);

  // 2) melhores dias da semana (aggregated)
  const bestDays = await db.query(`
    SELECT EXTRACT(DOW FROM ht.date) AS dow,
      COUNT(*) FILTER (WHERE ht.completed = true) as completed_count,
      COUNT(*) as total
    FROM habits h
    JOIN habit_tracking ht ON ht.habit_id = h.id
    WHERE h.user_id = $1
    GROUP BY dow
    ORDER BY completed_count DESC
    LIMIT 7
  `, [userId]);

  res.json({
    habits: statsQuery.rows,
    bestDays: bestDays.rows
  });
}

/**
 * streaks:
 * compute longest current streak and best streak for habit
 * We'll compute "current streak" by checking consecutive days backwards from today.
 * For simplicity we'll only check day-by-day completions.
 */
async function streaks(req, res) {
  const userId = req.userId;
  const habitId = parseInt(req.params.habitId, 10);

  // verify habit ownership
  const h = await db.query('SELECT id FROM habits WHERE id = $1 AND user_id = $2', [habitId, userId]);
  if (!h.rows.length) return res.status(404).json({ error: 'Hábito não encontrado' });

  // fetch all completed dates for habit ordered asc
  const rows = await db.query(
    `SELECT date FROM habit_tracking
     WHERE habit_id = $1 AND completed = true
     ORDER BY date ASC`,
    [habitId]
  );

  const dates = rows.rows.map(r => r.date);

  if (!dates.length) return res.json({ longestStreak: 0, currentStreak: 0 });

  // compute longest streak and current streak
  let longest = 0;
  let current = 0;
  let prev = null;
  let tmp = 0;

  for (let d of dates) {
    const day = new Date(d);
    if (prev === null) {
      tmp = 1;
    } else {
      const diff = (day - prev) / (1000 * 60 * 60 * 24);
      if (diff === 1) {
        tmp += 1;
      } else if (diff > 1) {
        if (tmp > longest) longest = tmp;
        tmp = 1;
      } else {
        // same day or weird order — ignore
      }
    }
    prev = day;
  }
  if (tmp > longest) longest = tmp;

  // compute current streak: count consecutive days backwards from today
  const today = new Date();
  let cs = 0;
  // build a set of ISO days for quick lookup
  const set = new Set(dates.map(d => d.toISOString().slice(0,10)));
  let pointer = new Date(today.toISOString().slice(0,10)); // midnight today
  while (set.has(pointer.toISOString().slice(0,10))) {
    cs++;
    pointer.setDate(pointer.getDate() - 1);
  }

  res.json({ longestStreak: longest, currentStreak: cs });
}

module.exports = {
  overview,
  streaks
};
