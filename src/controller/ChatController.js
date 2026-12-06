import { getQueryIntent } from "../rag/query_intent.js";
import { processQuery } from "../rag/process_query.js";
import { sendResponse } from "../utils/api_response.js"
export const chatController = async (res,message) => {
    try {
        const intent = await getQueryIntent(message)

        const result = await processQuery(intent)

        return sendResponse(res, {
            success: true,
            status: "operational",
            data: {
                products: result.products,
                aiResponse: result.response
            }
        });

    } catch (error) {

        console.error("Chat API Error:", error);

        return sendResponse(res, {
            success: false,
            status: "unavailable",
            message: "Our AI assistant is under maintainance. Please try again later.",
            httpStatus: 503
        });
    }

}