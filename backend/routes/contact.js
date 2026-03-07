const express = require('express');
const router = express.Router();
const db = require('../db/database');
const { sendContactEmail } = require('../utils/mailer');

// Submit contact form
router.post('/', (req, res) => {
  const { name, email, subject, message } = req.body;

  if (!name || !email || !subject || !message) {
    return res.status(400).json({ error: 'All fields are required.' });
  }

  try {
    const stmt = db.prepare(
      `INSERT INTO contacts (name, email, subject, message)
       VALUES (?, ?, ?, ?)`
    );
    const result = stmt.run(name, email, subject, message);

    // Send email notification (non-blocking)
    sendContactEmail({ name, email, subject, message }).catch(err =>
      console.error('Contact email error:', err.message)
    );

    res.status(201).json({ success: true, id: result.lastInsertRowid, message: 'Message received! We will get back to you soon.' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to send message.' });
  }
});

// Get all contact messages (admin)
router.get('/', (req, res) => {
  try {
    const rows = db.prepare('SELECT * FROM contacts ORDER BY created_at DESC').all();
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch messages.' });
  }
});

module.exports = router;
