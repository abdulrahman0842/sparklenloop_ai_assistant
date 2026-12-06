import express from "express";
import dotenv from "dotenv";
import { errorHandler } from "./src/middlewares/errorHandler.js";
import cors from "cors"

dotenv.config();
const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
app.use(cors({
    origin: process.env.FRONTEND_ORIGIN,
    credentials: false
}))

app.get("/", async (req, res) => {
    // const products = await supabase.from("products").select('*').limit(2)
    // const vec = await embedding.generate("This is query")
    // const result = await generateEmbeddings()
    // console.log(vec)
    // const resp = await getProducts({
    //     "category": "Ring",
    //     "color": null,
    //     "max_price": 200,
    //     "min_price": null,
    //     "occasion": null
    // },)
    // const intent = await getQueryIntent("i need some rings not more than 200rs")
    // const resp = await searchProductsSemantic("Rings for a wedding")
    res.json({ status: "ok", message: "Hello from LUMI", });
});

app.post("/api/chat", async (req, res) => {
    const message = req.body?.message;

    if (!message || typeof message !== "string" || !message.trim()) {
        return res.status(400).json({
            success: false,
            status: "error",
            message: "Please provide a valid message."
        });
    }

    const { chatController } = await import(
        "./src/controller/ChatController.js"
    );

    await chatController(res, message.trim());
});

app.use(errorHandler)

app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
});
