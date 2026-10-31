import { InferenceClient } from "@huggingface/inference"
import dotenv from "dotenv"
// import { GoogleGenerativeAIEmbeddings } from "@langchain/google-genai"
dotenv.config()

const client = new InferenceClient(process.env.HF_TOKEN)


export const embedding = {
    generate: async (input) => {
        return await client.featureExtraction({
            model: "microsoft/harrier-oss-v1-0.6b",
            inputs: input
        })
    }
}

// const model = new GoogleGenerativeAIEmbeddings({
//     apiKey: process.env.GOOGLE_API_KEY,
//     model: "gemini-embedding-001",
// });
// export const embedding = {
//     generate: async (input) => {
//         return await model.embedQuery(input);
//     },

//     generateDocuments: async (inputs) => {
//         return await model.embedDocuments(inputs);
//     }
// };
