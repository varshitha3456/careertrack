import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import cookieParser from "cookie-parser";
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import { validateOrigin } from "./middleware/originMiddleware.js";
import applicationRoutes from "./routes/applicationRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import dashboardRoutes from "./routes/dashboardRoutes.js";

dotenv.config();

const app = express();

const PORT = process.env.PORT || 5000;

// Middleware
app.use(express.json());

app.use(cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true
}));

app.use(cookieParser());

// Health check API
app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "CareerTrack backend is running"
    });
});

// Authentication routes
app.use(validateOrigin);

app.use("/api/auth", authRoutes);

app.use("/api/applications", applicationRoutes);

app.use("/api/users", userRoutes);

app.use("/api/dashboard", dashboardRoutes);

// Start server
const startServer = async () => {
    if (!process.env.JWT_SECRET) {
        console.error("JWT_SECRET is missing");
        process.exit(1);
    }

    await connectDB();

    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    });
};

startServer();