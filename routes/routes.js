const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');

// Public Route
router.get('/', (req, res) => {
    res.send("Public Route Accessed");
});

// Protected Route
router.get('/secure', auth, (req, res) => {
    res.send("Secure Route Accessed");
});

module.exports = router;