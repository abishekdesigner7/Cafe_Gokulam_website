const express = require('express');
const router = express.Router();
const db = require('../db/database');
const { sendReservationEmail } = require('../utils/mailer');

// Create a reservation
router.post('/', (req, res) => {
  const { name, email, phone, date, time, guests, message } = req.body;

  if (!name || !email || !phone || !date || !time || !guests) {
    return res.status(400).json({ error: 'All required fields must be provided.' });
  }

  try {
    const stmt = db.prepare(
      `INSERT INTO reservations (name, email, phone, date, time, guests, message)
       VALUES (?, ?, ?, ?, ?, ?, ?)`
    );
    const result = stmt.run(name, email, phone, date, time, guests, message || '');

    // Send email notification (non-blocking)
    sendReservationEmail({ name, email, phone, date, time, guests, message }).catch(err =>
      console.error('Reservation email error:', err.message)
    );

    res.status(201).json({ success: true, id: result.lastInsertRowid, message: 'Reservation confirmed!' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to save reservation.' });
  }
});

// Get all reservations (admin)
router.get('/', (req, res) => {
  try {
    const rows = db.prepare('SELECT * FROM reservations ORDER BY created_at DESC').all();
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch reservations.' });
  }
});

module.exports = router;
