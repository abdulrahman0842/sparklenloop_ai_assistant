import { ChatGroq } from "@langchain/groq";
import dotenv from "dotenv";
import { getRequiredEnv } from "./env.js";

dotenv.config();

const GROQ_API_KEY = getRequiredEnv("GROQ_API_KEY");

export const lightLLM = new ChatGroq({
    model: "openai/gpt-oss-120b",
    apiKey: GROQ_API_KEY,
    temperature: 0
});

export const finalLLM = new ChatGroq({
    model: "openai/gpt-oss-120b",
    apiKey: GROQ_API_KEY
});