import { chromaCollection } from "../../config/chroma.js"

export const ingestData = async (product) => {

    const productString = `
        Product Name: ${product.name}
        Category: ${product.category}
        Tags: ${product.tags}
        Desciption: ${product.description}`
    const id = product.id
    const metadata = {
        name: product.name,
        category: product.category,
        price: product.price,
        tags: product.tags
    }

    const result = await chromaCollection.add({
        ids: [id],
        documents: [productString],
        metadatas: [metadata],
    })

    return result
}