import express from "express";
import dotenv from "dotenv";
import { retrieveData } from "./src/rag/data_retrieval.js";
import { AIMessage, HumanMessage } from "@langchain/core/messages";
import { generateEmbeddings } from "./src/rag/generate_embeddings.js";


dotenv.config();
const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());


app.get("/", (req, res) => {
    retrieveData("Who was he before becoming president?", [
        new HumanMessage('Who is president of USA?'), new AIMessage('President of USA is Donald Trump')])
    res.json({ status: "ok", port: Number(port) });
});

app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
});
