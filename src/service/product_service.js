import { supabase } from "../config/supabase.js"
import { embedding } from "../config/embedding.js"

export const getProducts = async (filters) => {
    let query = supabase.from('products').select('id,name,description,price,"thumbnailImage",category,discount,category_id,slug')

    if (filters.category) {
        query = query.eq('category', filters.category)
    }
    if (filters.max_price != null) {
        query = query.lte('price', filters.max_price)
    }

    if (filters.min_price != null) {
        query = query.gte('price', filters.min_price)
    }
    const { data, error } = await query
    if (error) {
        throw new Error(error.message)
    }

    return data ?? []
}

export const searchProductsSemantic = async (query) => {

    // Generate query embedding
    const queryEmbedding = await embedding.generate(query)
    console.log(queryEmbedding)
    // Perform vector similarity search
    const { data, error } = await supabase.rpc(
        "match_products",
        {
            query_embedding: queryEmbedding,
            // match_threshold: 0.5,
            match_count: 5
        }
    );

    if (error) {
        throw new Error(`Semantic search failed: ${error.message}`);
    }

    return data ?? [];
};
