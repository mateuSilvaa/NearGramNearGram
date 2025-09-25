const argon2 = require('argon2');
const jwt = require('jsonwebtoken');
const { Pool } = require('pg');

const pool = new Pool({ connectionString: process.env.DATABASE_URL });

async function register({ email, password, username, display_name }) {
  const password_hash = await argon2.hash(password, { type: argon2.argon2id });
  const client = await pool.connect();
  try {
    const r = await client.query(
      'INSERT INTO users (email,password_hash,username,display_name,created_at,updated_at) VALUES ($1,$2,$3,$4,now(),now()) RETURNING id',
      [email, password_hash, username, display_name]
    );
    const userId = r.rows[0].id;
    const token = jwt.sign({ uid: userId }, process.env.EMAIL_SECRET || 'email-secret', { expiresIn: '1d' });
    // TODO: send email via mailer
    console.log('Email verify token (dev):', token);
    return userId;
  } finally {
    client.release();
  }
}

async function login(email, password) {
  const client = await pool.connect();
  try {
    const r = await client.query('SELECT id,password_hash FROM users WHERE email=$1', [email]);
    if (!r.rows[0]) throw new Error('invalid credentials');
    const ok = await argon2.verify(r.rows[0].password_hash, password);
    if (!ok) throw new Error('invalid credentials');
    const access = jwt.sign({ uid: r.rows[0].id }, process.env.JWT_SECRET || 'jwt-secret', { expiresIn: '15m' });
    const refresh = jwt.sign({ uid: r.rows[0].id }, process.env.REFRESH_SECRET || 'refresh-secret', { expiresIn: '30d' });
    return { access_token: access, refresh_token: refresh };
  } finally {
    client.release();
  }
}

async function verifyEmail(token) {
  const payload = jwt.verify(token, process.env.EMAIL_SECRET || 'email-secret');
  const client = await pool.connect();
  try {
    await client.query('UPDATE users SET is_email_verified=true WHERE id=$1', [payload.uid]);
  } finally {
    client.release();
  }
}

module.exports = { register, login, verifyEmail };
