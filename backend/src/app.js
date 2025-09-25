const express = require('express');
const bodyParser = require('body-parser');
const authRoutes = require('./routes/auth');
const mediaRoutes = require('./routes/media');
const helmet = require('helmet');
const cors = require('cors');

const app = express();
app.use(bodyParser.json());
app.use(helmet());
app.use(cors({ origin: true, credentials: true }));

app.get('/health', (req, res) => res.json({ ok: true }));

app.use('/auth', authRoutes);
app.use('/media', mediaRoutes);

module.exports = app;
