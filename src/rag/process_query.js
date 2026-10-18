import { supabase } from "../config/supabase.js"
import { getProducts } from "../service/product_service.js"

export const processQuery = async (query_intent) => {
    const retrieval = query_intent.retrieval
    const filters = query_intent.filters
    if (retrieval === "structured") {
        
        const data = await getProducts(filters)

        if (query_intent.intent === "search") {
            return {
                products: data,
                response: null,
            }
        }
        if (query_intent.intent === "recommendation") {
            const response = 'ai message'
            return {
                products: data,
                response: response
            }
        }


    }

    if (retrieval === "semantic") {
        // vector search
    }
}