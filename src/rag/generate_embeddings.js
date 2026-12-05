import { embedding } from "../config/embedding.js"
import { supabase } from "../config/supabase.js"


// This method will fetch all products and create their embeddings and store into products table
// Not in regular use

export const generateEmbeddings = async () => {

    const { data, error } = await supabase.from("products_with_variants").select('*')
    console.log(data.length, error)
    for (const product of data) {

        const text = `
        Name: ${product.name} 
        Category: ${product.category}
        Description: ${product.description}
        Colors: ${product.variants.map(vr => vr.color)}`

        const vector = await embedding.generate(text)


        const { data, error } = await supabase
            .from('products')
            .update({ embedding: vector })
            .eq('id', product.id)
            .select()
        console.log(error)

    }
    console.log('Completed')

}
