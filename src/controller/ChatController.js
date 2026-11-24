import { getQueryIntent } from "../rag/query_intent.js";
import { processQuery } from "../rag/process_query.js";

export const chatController = async (message) => {
    const intent = await getQueryIntent(message)

    const result = await processQuery(intent)
    
    return result ?? {
        products: null,
        response: null,
    }
}