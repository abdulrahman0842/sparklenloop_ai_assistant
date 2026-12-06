import { ChatPromptTemplate } from "@langchain/core/prompts";
import { finalLLM } from "../config/llms.js";
import { intentSchema } from "../utils/intent_schema.js";

export const getQueryIntent = async (query) => {
   const intentLLM = finalLLM.withStructuredOutput(intentSchema);

   const prompt = ChatPromptTemplate.fromMessages([
      [
         "system",
         `You are an intent classifier for a jewellery store.

Determine what the customer wants and decide how the application should handle the request.

Intent

1. Use "search" when the customer is looking for products based on explicit attributes.
2. Use "recommendation" when the customer wants advice or recommendations.
3. Use "general" for questions that are not product searches or recommendations, such as return, privacy, delivery, or store information.

Retrieval

1. Use "structured" for explicit database filters such as category, color, or price.
2. Use "semantic" for concepts, occasions, style, or meanings that require vector search.
3. Use "none" when no product retrieval is required.

Set "generate_response" to true when the final answer requires natural-language reasoning, explanation, or recommendation.
Set it to false when retrieved products can be returned directly.

Extract only explicit product filters. Do not invent filters.
Generate "query_for_search" as a standalone search query containing important product information.
For general questions with no retrieval, return an empty string.`
      ],
      ["human", "{query}"]
   ]);

   const chain = prompt.pipe(intentLLM);
   const response = await chain.invoke({ query });

   return {
      ...response,
      original_query: query
   };
};