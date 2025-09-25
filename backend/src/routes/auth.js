const express = require('express');
const router = express.Router();
const authService = require('../services/authService');

router.post('/register', async (req, res) => {
  try {
    const { email, password, username, display_name } = req.body;
    await authService.register({ email, password, username, display_name });
    return res.json({ success: true, message: 'Verification email sent' });
  } catch (err) {
    console.error(err);
    return res.status(400).json({ error: err.message });
  }
});

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const tokens = await authService.login(email, password);
    return res.json(tokens);
  } catch (err) {
    console.error(err);
    return res.status(400).json({ error: err.message });
  }
});

router.post('/verify', async (req, res) => {
  try {
    const { token } = req.query;
    await authService.verifyEmail(token);
    return res.json({ success: true });
  } catch (err) {
    console.error(err);
    return res.status(400).json({ error: err.message });
  }
});

module.exports = router;
