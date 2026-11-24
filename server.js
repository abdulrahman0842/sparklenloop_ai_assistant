import express from "express";
import dotenv from "dotenv";
import { getQueryIntent } from "./src/rag/query_intent.js";
import { processQuery } from "./src/rag/process_query.js";
import { errorHandler } from "./src/middlewares/errorHandler.js";
import cors from "cors"

dotenv.config();
const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
app.use(cors({
    origin: "http://localhost:5173",
    credentials: false
}))

app.get("/", async (req, res) => {
    // const products = await supabase.from("products").select('*').limit(2)
    // const vec = await embedding.generate("This is query")
    // const result = await generateEmbeddings()
    // console.log(vec)
    res.json({ status: "ok", message: "Hello from LUMI", });
});

app.post("/api/chat", async (req, res) => {
    const message = req.body.message
 
    const intent = await getQueryIntent(message)

    const result = await processQuery(intent)

    res.json({ products: result.products, aiResponse: result.response });
});

app.use(errorHandler)

app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
});
