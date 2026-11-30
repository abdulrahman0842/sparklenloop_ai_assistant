import express from "express";
import dotenv from "dotenv";
import { errorHandler } from "./src/middlewares/errorHandler.js";
import cors from "cors"
// import { chatController } from "./src/controller/ChatController.js"
import { getProducts, searchProductsSemantic } from "./src/service/product_service.js";
import { supabase } from "./src/config/supabase.js";
import { getQueryIntent } from "./src/rag/query_intent.js";
dotenv.config();
const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
app.use(cors({
    origin: "http://localhost:5173",
    credentials: false
}))

app.get("/", async (req, res) => {
    // const products = await supabase.from("products").select('*').limit(2)
    // const vec = await embedding.generate("This is query")
    // const result = await generateEmbeddings()
    // console.log(vec)
    const resp = await getProducts({
        "category": "Ring",
        "color": null,
        "max_price": 200,
        "min_price": null,
        "occasion": null
    },)
    // const intent = await getQueryIntent("i need some rings not more than 200rs")
    // const resp = await searchProductsSemantic("Rings for a wedding")
    res.json({ status: "ok", message: "Hello from LUMI", resp });
});

app.post("/api/chat", async (req, res) => {
    const message = req.body.message
    console.log(message)
    const { chatController } = await import(
        "./src/controller/ChatController.js"
    );

    const response = await chatController(message)
    console.log(response)
    res.json({ products: response.products, aiResponse: response.response });

});

app.use(errorHandler)

app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
});
