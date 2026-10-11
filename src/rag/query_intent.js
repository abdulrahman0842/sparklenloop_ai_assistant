import { ChatPromptTemplate } from "@langchain/core/prompts"
import { finalLLM } from "../config/llms.js"
import { intentSchema } from "../utils/intent_schema.js"

export const getQueryIntent = async (query) => {
   const intentLLM = finalLLM.withStructuredOutput(intentSchema)

   const prompt = ChatPromptTemplate.fromMessages([
      [
         "system",
         `You are an intent classifier for a jewellery store.

Determine what the customer wants and decide how the application should handle the request.

Intent

1. Use "search" when the customer is looking for products based on explicit attributes such as:
   - category
   - color
   - price
   - product type
   - other clearly specified product attributes

2. Use "recommendation" when the customer wants advice or recommendations, such as:
   - what jewellery would suit a wedding
   - what product would suit a particular occasion
   - which product should they choose
   - what would look good with an outfit

3. Use "general" for questions that are not product searches or recommendations, such as:
   - return policy
   - privacy policy
   - delivery information
   - store information

Retrieval

After determining the intent, determine the required retrieval method.

1. Use "structured" when the request can be answered by filtering the database using explicit attributes such as:
   - category
   - color
   - minimum price
   - maximum price

2. Use "semantic" when the request requires semantic/vector search because the user describes a concept, occasion, style, or meaning that cannot be reliably represented using simple database filters.

Examples:
   - jewellery for a wedding
   - elegant jewellery
   - something suitable for a formal occasion
   - traditional jewellery for Eid

3. Use "none" when no product retrieval is required.

Examples:
   - What is your return policy?
   - What are your delivery options?
   - What is your privacy policy?

Generate response

Set "generate_response" to true when the final answer requires natural-language reasoning, explanation, or recommendation.

Set it to false when the application can directly return the retrieved products without an LLM-generated explanation.

Examples:

"Show me gold necklaces under ₹2000"
→ generate_response: false

"Which jewellery would you recommend for a wedding?"
→ generate_response: true

"What is your return policy?"
→ generate_response: true

Filters

Extract explicit product filters from the customer's query.

If a filter is not mentioned, return null.

Do not invent filters.

Occasion
Properly analyze the query and identify the occasion.

Examples:
"Suitable neckalce for bridal dress."
- occasion:"wedding"
"What to wear with a maroon suit this eid?"
- occasion:"Eid"/"Festive"

Search query

Generate "query_for_search" as a standalone search query containing the important semantic/product information from the customer's request.

Do not include conversational filler.

For structured searches, include the relevant product terms.
For semantic searches, rewrite the request into a useful semantic search query.
For general questions with no retrieval, return an empty string.`,
      ],
      [
         "human",
         "{query}"
      ]
   ]);

   const chain = prompt.pipe(intentLLM)
   const response = await chain.invoke({ query })

   return response
}