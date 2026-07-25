import { ChatPromptTemplate, MessagesPlaceholder } from "@langchain/core/prompts"
import { finalLLM } from "../config/llms.js"

export const generateResponse = async (retrievedDocs, query, chatHistory) => {
    try {
        const products = retrievedDocs.documents.join("\n")
        const prompt = ChatPromptTemplate.fromMessages([
            ["system",
                `Given a chat history, related products and user query, answer the user's question and if user wants suggestions suggest them products.
            Products: {products}`
            ],
            new MessagesPlaceholder("chatHistory"),
            [
                "human",
                "User query: {query}"
            ]
        ])

        const chain = prompt.pipe(finalLLM)
        const response = await chain.invoke({ query, chatHistory, products })
        return response.content
    } catch (error) {
        console.log("Error:", error)
        return null
    }
}