const express = require('express');
const router = express.Router();
const { createEntry, getEntries } = require('../controllers/journalController');
const auth = require('../middleware/auth');

router.post('/', auth, createEntry);
router.get('/', auth, getEntries);

module.exports = router;
