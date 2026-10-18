import { ChatPromptTemplate, MessagesPlaceholder } from "@langchain/core/prompts"
import { lightLLM } from "../config/llms.js"
// import { chromaCollection } from "../config/chroma.js"
import { supabase } from "../config/supabase.js"
import { embedding } from "../config/embedding.js"
const generateCondensedQuery = async (query, chatHistory) => {
    const prompt = ChatPromptTemplate.fromMessages([
        [
            "system",
            `Given a chat history and the latest user query, look for coreferences or dependencies. 
                If the latest query refers to context from the chat history, rephrase it into a standalone query that contains all the necessary background context. 
                This rephrased query will be used directly to search a vector database for relevant documents, so it must be clear and self-contained.`
        ],
        new MessagesPlaceholder('chatHistory'),
        [
            "system",
            `Do NOT answer the query.Just return the rephrased query or the original query if no rephrasing is needed.`
        ],
        [
            "human",
            `Latest User Query: {query}`
        ]
    ]
    )
    const chain = prompt.pipe(lightLLM)
    const response = await chain.invoke({ query, chatHistory })
    return response.content

}

export const retrieveData = async (query, chatHistory) => {
    try {
        // let condensedQuery = query
        // if (chatHistory && chatHistory.length >= 2) {
        //     const response = await generateCondensedQuery(query, chatHistory)
        //     condensedQuery = response
        // }

        const query_embedding = await embedding.generate(query)
        // Querying from Chroma DB
        // const documents = await chromaCollection.query({ queryTexts: condensedQuery })

        // Querying from Supabase 
        const { data: documents, error } = await supabase.rpc('match_products', {
            query_embedding: query_embedding,
            match_count: 5
        })
        return documents
    } catch (error) {
        console.log('Error at retrieveData:', error)
    }
}