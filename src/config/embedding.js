import { InferenceClient } from "@Huggingface/inference"
import dotenv from "dotenv"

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

