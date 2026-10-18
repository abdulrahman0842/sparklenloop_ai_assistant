import { supabase } from "../config/supabase.js"

export const getProducts = async (filters) => {
    let query = supabase.from('products_with_variants').select('*')

    if (filters.category) {
        query = query.eq('category', filters.category)
    }
    if (filters.max_price) {
        query = query.lte('price', filters.max_price)
    }

    if (filters.min_price) {
        query = query.gte('price', filters.min_price)
    }
    const { data, error } = await query
    if (error) {
        throw new Error(error)
    }

    return data ?? []
}