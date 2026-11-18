import express from "express";
import dotenv from "dotenv";
import { getQueryIntent } from "./src/rag/query_intent.js";
import { processQuery } from "./src/rag/process_query.js";
import { errorHandler } from "./src/middlewares/errorHandler.js";
import cors from "cors"
import { supabase } from "./src/config/supabase.js";

dotenv.config();
const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
app.use(cors())

app.get("/", async (req, res) => {
    const products = await supabase.from("products").select('*').limit(2)
    res.json({ status: "ok", port: Number(port), message: "Hello from LUMI", products });
});

app.post("/chat", async (req, res) => {
    const message = req.body.message

    const intent = await getQueryIntent(message)

    const result = await processQuery(intent)

    res.json({ result, intent });
});

app.use(errorHandler)

app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
});
