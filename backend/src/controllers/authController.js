// src/controllers/authController.js
const Joi = require('joi');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('../db');
const { registerSchema, loginSchema } = require('../utils/validators');

const JWT_SECRET = process.env.JWT_SECRET || 'dev_secret';
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '7d';
const BCRYPT_SALT = parseInt(process.env.BCRYPT_SALT || '10', 10);

async function register(req, res) {
  const { error, value } = registerSchema.validate(req.body);
  if (error) return res.status(400).json({ error: error.message });

  const { name, email, password } = value;

  const exists = await db.query('SELECT id FROM users WHERE email = $1', [email]);
  if (exists.rows.length) return res.status(400).json({ error: 'Email já cadastrado' });

  const hash = await bcrypt.hash(password, BCRYPT_SALT);
  const result = await db.query(
    'INSERT INTO users (name, email, password) VALUES ($1, $2, $3) RETURNING id, name, email, created_at',
    [name, email, hash]
  );

  const user = result.rows[0];
  const token = jwt.sign({ userId: user.id }, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });
  res.status(201).json({ user, token });
}

async function login(req, res) {
  const { error, value } = loginSchema.validate(req.body);
  if (error) return res.status(400).json({ error: error.message });

  const { email, password } = value;
  const result = await db.query('SELECT id, name, email, password FROM users WHERE email = $1', [email]);
  const user = result.rows[0];
  if (!user) return res.status(400).json({ error: 'Credenciais inválidas' });

  const ok = await bcrypt.compare(password, user.password);
  if (!ok) return res.status(400).json({ error: 'Credenciais inválidas' });

  const token = jwt.sign({ userId: user.id }, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });
  res.json({ user: { id: user.id, name: user.name, email: user.email }, token });
}

async function me(req, res) {
  const userId = req.userId;
  const result = await db.query('SELECT id, name, email, created_at FROM users WHERE id = $1', [userId]);
  if (!result.rows.length) return res.status(404).json({ error: 'Usuário não encontrado' });
  res.json(result.rows[0]);
}

module.exports = {
  register,
  login,
  me
};
