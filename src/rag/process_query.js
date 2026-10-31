import { supabase } from "../config/supabase.js"
import { getRecommendation } from "../service/llm_service.js"
import { getProducts,searchProductsSemantic } from "../service/product_service.js"

export const processQuery = async (query_intent) => {
    const retrieval = query_intent.retrieval
    const filters = query_intent.filters
    if (retrieval === "structured") {

        const data = await getProducts(filters)
        
        if (!data || data.length === 0) {
            return {
                products: null,
                response: null,

            }
        }
        
        if (query_intent.intent === "search") {
            return {
                products: data,
                response: null,
            }
        }
        if (query_intent.intent === "recommendation") {
            const response = await getRecommendation(data, query_intent.query_for_search,)
            return {
                products: data,
                response: response
            }
        }


    }

    
if (retrieval === "semantic") {
    const data = await searchProductsSemantic(
        query_intent.query_for_search,
        filters
    );

    if (!data || data.length === 0) {
        return {
            products: null,
            response: null
        };
    }

    if (query_intent.intent === "search") {
        return {
            products: data,
            response: null
        };
    }

    if (query_intent.intent === "recommendation") {
        const response = await getRecommendation(
            data,
            query_intent.query_for_search
        );

        return {
            products: data,
            response: response
        };
    }
}

}