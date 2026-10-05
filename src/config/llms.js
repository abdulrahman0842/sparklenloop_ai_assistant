import { ChatGroq } from "@langchain/groq";
import dotenv from "dotenv"

dotenv.config()

export const lightLLM = new ChatGroq({
    model: "openai/gpt-oss-120b",
    apiKey: process.env.GROQ_API_KEY,
    temperature: 0
})

export const finalLLM = new ChatGroq({
    model: "openai/gpt-oss-120b",
    apiKey: process.env.GROQ_API_KEY
})