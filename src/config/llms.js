import { ChatGroq } from "@langchain/groq";
import dotenv from "dotenv"

dotenv.config()

export const lightLLM = new ChatGroq({
    model: "llama-3.3-70b-versatile",
    apiKey: process.env.GROQ_API_KEY,
    temperature:0
})

export const finalLLM = new ChatGroq({
    model: "llama-3.1-8b-instant",
    apiKey: process.env.GROQ_API_KEY
})