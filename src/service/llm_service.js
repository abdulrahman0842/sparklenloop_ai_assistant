import { finalLLM } from "../config/llms.js"
import { recommendationPrompt } from "../utils/prompts.js"

export const getRecommendation = async (products, userQuery) => {
    const chain = recommendationPrompt
        .pipe(finalLLM)

    const response = await chain.invoke({ products: JSON.stringify(products), userQuery: userQuery })

    return response.content

}       