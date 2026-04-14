const express = require('express');
const app = express();
const logger = require('./middleware/logger');
const routes = require('./routes/routes');

const PORT = 3000;

// ---------------- GLOBAL MIDDLEWARE ----------------
app.use(logger);  // apply logging middleware globally

// ---------------- ROUTES ----------------
app.use('/', routes);

// ---------------- ERROR HANDLING MIDDLEWARE ----------------
app.use((err, req, res, next) => {
    console.error("Error:", err.message);
    res.status(500).json({
        success: false,
        message: "Internal Server Error"
    });
});

// ---------------- SERVER START ----------------
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});