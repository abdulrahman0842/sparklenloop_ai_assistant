import { ChatPromptTemplate } from "@langchain/core/prompts";
import { finalLLM } from "../config/llms.js";
import { recommendationPrompt } from "../utils/prompts.js";

export const getRecommendation = async (products, userQuery) => {
    const chain = recommendationPrompt.pipe(finalLLM);
    const response = await chain.invoke({
        products: JSON.stringify(products),
        userQuery
    });

    return response.content;
};

export const getGeneralResponse = async (userQuery) => {
    const prompt = ChatPromptTemplate.fromMessages([
        [
            "system",
            `You are the AI shopping assistant for Sparkle & Loop, an artificial jewellery store.
Answer the customer's general question briefly and accurately. If the requested information is not available,
state that clearly and suggest contacting the store for confirmation. Do not invent store policies, prices,
availability, delivery details, or account information.`
        ],
        ["human", "{userQuery}"]
    ]);

    const response = await prompt.pipe(finalLLM).invoke({ userQuery });
    return response.content;
};