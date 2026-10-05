import express from "express";
import dotenv from "dotenv";
import { retrieveData } from "./src/rag/data_retrieval.js";
import { AIMessage, HumanMessage } from "@langchain/core/messages";
import { generateEmbeddings } from "./src/rag/generate_embeddings.js";


dotenv.config();
const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

app.get("/", async (req, res) => {
    res.json({ status: "ok", port: Number(port), message: "Hello from LUMI" });
});

app.get("/chat", async (req, res) => {
    const message = req.message
    const chatHistory = []
    const data = await retrieveData(message, chatHistory)
    res.json({ status: "ok", port: Number(port) });
});

app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
});
