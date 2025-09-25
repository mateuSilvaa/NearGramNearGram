const express = require('express');
const router = express.Router();
const { S3Client, PutObjectCommand } = require('@aws-sdk/client-s3');
const { getSignedUrl } = require('@aws-sdk/s3-request-presigner');
const { Pool } = require('pg');
const pool = new Pool({ connectionString: process.env.DATABASE_URL });

router.post('/presign', async (req, res) => {
  try {
    const { filename, content_type } = req.body;
    const s3 = new S3Client({ region: process.env.AWS_REGION || 'us-east-1' });
    const key = `uploads/${Date.now()}_${Math.random().toString(36).slice(2)}_${filename}`;
    const command = new PutObjectCommand({ Bucket: process.env.S3_BUCKET || 'neargram-dev-uploads', Key: key, ContentType: content_type });
    const url = await getSignedUrl(s3, command, { expiresIn: 60 });
    const client = await pool.connect();
    try {
      const r = await client.query('INSERT INTO media (owner_id,storage_key,mime_type,created_at) VALUES (NULL,$1,$2,now()) RETURNING id', [key, content_type]);
      return res.json({ upload_url: url, media_id: r.rows[0].id, storage_key: key });
    } finally {
      client.release();
    }
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'presign error' });
  }
});

module.exports = router;
