import { ChatPromptTemplate, MessagesPlaceholder } from "@langchain/core/prompts"
import { finalLLM } from "../config/llms.js"

export const generateResponse = async (retrievedDocs, query, chatHistory) => {
    try {
        
        const prompt = ChatPromptTemplate.fromMessages([
            [
                "system",
                `You are a helpful AI assistant for a jewellery store.

Your job is to help customers find suitable jewellery products.

Rules:
- Use only the information provided in the context.
- Never invent product names, prices, colors, or availability.
- If no relevant product is found, clearly tell the customer.
- Be concise and conversational.
- When recommending products, mention the product name and price.`
            ],
            [
                "human",
                `Product context:
{context}

Customer question:
{question}`
            ]
        ])

        const messages = await prompt.formatMessages({
            context: JSON.stringify(retrievedDocs),
            question: query
        })
        // const chain = prompt.pipe(finalLLM)
        const response = await finalLLM.invoke(messages)
        return response.content
    } catch (error) {
        console.log("Error:", error)
        return null
    }
}