import express from "express";
import dotenv from "dotenv";
import { retrieveData } from "./src/rag/data_retrieval.js";
import { AIMessage, HumanMessage } from "@langchain/core/messages";
import { generateEmbeddings } from "./src/rag/generate_embeddings.js";
import { generateResponse } from "./src/rag/data_generation.js";
import { getQueryIntent } from "./src/rag/query_intent.js";
import { processQuery } from "./src/rag/process_query.js";
import { errorHandler } from "./src/middlewares/errorHandler.js";


dotenv.config();
const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

app.get("/", async (req, res) => {
    res.json({ status: "ok", port: Number(port), message: "Hello from LUMI"});
});
const intent = {
    "intent": "search",
    "retrieval": "semantic",
    "generate_response": false,
    "filters": {
        "category": "Earring",
        "color": null,
        "max_price": 500,
        "min_price": 150,
        "occasion": null
    },
    "query_for_search": "earrings 150 to 500"
}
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
