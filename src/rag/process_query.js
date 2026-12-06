import { supabase } from "../config/supabase.js"
import { getRecommendation, getGeneralResponse } from "../service/llm_service.js"
import { getProducts, searchProductsSemantic } from "../service/product_service.js"

export const processQuery = async (query_intent) => {
    const retrieval = query_intent.retrieval
    const filters = query_intent.filters

    if (intentIsGeneral(query_intent)) {
        return {
            products: null,
            response: await getGeneralResponse(
                query_intent.original_query || query_intent.query_for_search
            )
        }
    }

    if (retrieval === "structured") {

        const data = await getProducts(filters)
        
        if (!data || data.length === 0) {
            return {
                products: null,
                response: null,

            }
        }
        
        if (query_intent.intent === "recommendation") {
            return {
                products: data,
                response: await getRecommendation(data, query_intent.query_for_search)
            }
        }

        return {
            products: data,
            response: null
        }
    }

    if (retrieval === "semantic") {
        const data = await searchProductsSemantic(
            query_intent.query_for_search
        );

        if (!data || data.length === 0) {
            return {
                products: null,
                response: null
            };
        }

        if (query_intent.intent === "recommendation") {
            return {
                products: data,
                response: await getRecommendation(data, query_intent.query_for_search)
            }
        }

        return {
            products: data,
            response: null
        };
    }

    return {
        products: null,
        response: "I'm unable to process that request. Please try asking about a specific product or occasion."
    };
};

const intentIsGeneral = (query_intent) =>
    query_intent.intent === "general" || query_intent.retrieval === "none";