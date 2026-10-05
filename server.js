import express from "express";
import dotenv from "dotenv";
import { retrieveData } from "./src/rag/data_retrieval.js";
import { AIMessage, HumanMessage } from "@langchain/core/messages";
import { generateEmbeddings } from "./src/rag/generate_embeddings.js";
import { generateResponse } from "./src/rag/data_generation.js";


dotenv.config();
const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

app.get("/", async (req, res) => {
    res.json({ status: "ok", port: Number(port), message: "Hello from LUMI" });
});

// const query = "Show me hyderabadi jewellery for a wedding function"
// const data = await retrieveData(query, [])
// console.log("Data", data)
// const response = await generateResponse(data, query, [])
// console.log("Response", response)

app.get("/chat", async (req, res) => {
    const message = req.message
    const chatHistory = []
    const data = await retrieveData(message, chatHistory)
    const response = await generateResponse(data, message, chatHistory)

    res.json({ status: "ok", port: Number(port) });
});

app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
});
