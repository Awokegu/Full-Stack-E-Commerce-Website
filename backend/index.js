require('dotenv').config();
const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const connectDB = require('./config/db');
const router = require('./routes');

const app = express();

const frontendOrigins = (process.env.FRONTEND_URL || 'http://localhost:3000')
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);

app.use(cors({
    origin: frontendOrigins,
    credentials: true
}));

// Middleware
app.use(express.json());
app.use(cookieParser());
app.use(async (req, res, next) => {
    try {
        await connectDB();
        next();
    } catch (error) {
        console.error("Database connection failed:", error);
        res.status(503).json({
            message: "Database unavailable. Check the backend MONGODB_URI and database network access.",
            error: true,
            success: false
        });
    }
});

// Routes
app.use("/api", router);

module.exports = app;

if (require.main === module) {
    const PORT = process.env.PORT || 8080;

    connectDB()
        .then(() => {
            app.listen(PORT, () => {
                console.log("Server is running on port " + PORT);
            });
        })
        .catch((error) => {
            console.error("Failed to start server:", error);
            process.exitCode = 1;
        });
}
