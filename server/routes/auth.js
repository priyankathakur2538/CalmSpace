const express = require('express');
const router = express.Router();
// For Firebase-based authentication, most auth is client-side.
// This route is a lightweight health endpoint to check server.
router.get('/ping', (req, res) => res.json({ ok: true, server: 'calmspace' }));
module.exports = router;
