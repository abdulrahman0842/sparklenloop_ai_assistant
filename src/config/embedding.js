// import { InferenceClient } from "@huggingface/inference"
import dotenv from "dotenv"
import { GoogleGenerativeAIEmbeddings } from "@langchain/google-genai"
import { getRequiredEnv } from "./env.js";

dotenv.config()

// const client = new InferenceClient(process.env.HF_TOKEN)


// export const embedding = {
//     generate: async (input) => {
//         return await client.featureExtraction({
//             model: "microsoft/harrier-oss-v1-0.6b",
//             inputs: input
//         })
//     }
// }

const GEMINI_API_KEY = getRequiredEnv("GEMINI_API_KEY");

const model = new GoogleGenerativeAIEmbeddings({
    apiKey: GEMINI_API_KEY,
    model: "gemini-embedding-001",
});
export const embedding = {
    generate: async (input) => model.embedQuery(input),
    generateDocuments: async (inputs) => model.embedDocuments(inputs)
};
