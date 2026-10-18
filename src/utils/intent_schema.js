import { z } from "zod"

export const intentSchema = z.object({
    intent: z.enum(["search", "recommendation", "general"]),
    retrieval: z.enum(["structured", "semantic", "none"]),
    generate_response: z.boolean(),
    filters: z.object({
        category: z.enum(["Ring", "Necklace", "Bracelet", "Earring", "Bangle", "Chain Pendant Set"]).nullable(),
        color: z.string().nullable(),
        max_price: z.number().nullable(),
        min_price: z.number().nullable(),
        occasion: z.string().nullable()
    }),
    query_for_search: z.string()

})