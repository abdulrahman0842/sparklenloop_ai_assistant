import express from "express";
import dotenv from "dotenv";
import { errorHandler } from "./src/middlewares/errorHandler.js";
import cors from "cors";

dotenv.config();

const app = express();

app.use(express.json({ limit: "1mb" }));

const allowedOrigins = (process.env.FRONTEND_ORIGIN || "")
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean);

app.use(cors({
    origin: allowedOrigins.length > 0
        ? (origin, callback) => callback(null, !origin || allowedOrigins.includes(origin))
        : false,
    credentials: false
}));

app.get("/", (req, res) => {
    res.json({ status: "ok", message: "Hello from LUMI" });
});

app.post("/api/chat", async (req, res, next) => {
    try {
        const message = req.body?.message;

        if (!message || typeof message !== "string" || !message.trim()) {
            return res.status(400).json({
                success: false,
                status: "error",
                message: "Please provide a valid message."
            });
        }

        const { chatController } = await import("./src/controller/ChatController.js");
        await chatController(res, message.trim());
    } catch (error) {
        next(error);
    }
});

app.use(errorHandler);

if (process.env.VERCEL !== "1") {
    const port = process.env.PORT || 3000;
    app.listen(port, () => {
        console.log(`Server running on http://localhost:${port}`);
    });
}

export default app;
