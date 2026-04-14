import { sanityClient } from "./client"

export async function getAllProducts() {
  return sanityClient.fetch(`
    *[_type == "product" && !(_id in path("drafts.**"))] | order(name asc) {
      _id, name, slug, description, price, sku, category, stock, isActive, image
    }
  `)
}
 
export async function getProductById(id: string) {
  return sanityClient.fetch(
    `*[_type == "product" && _id == $id][0]`,
    { id }
  )
}
 
export async function createProduct(data: {
  name: string
  description?: string
  price: number
  sku?: string
  category?: string
  stock: number
  isActive: boolean
}) {
  return sanityClient.create({
    _type: 'product',
    ...data,
    slug: {
      _type: 'slug',
      current: data.name.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]+/g, ''),
    },
  })
}
 
export async function updateProduct(id: string, data: Partial<{
  name: string
  description: string
  price: number
  sku: string
  category: string
  isActive: boolean
}>) {
  return sanityClient.patch(id).set(data).commit()
}
 
export async function deleteProduct(id: string) {
  // Use a transaction to delete references first, then the product
  // This prevents the "document has references" error
  const stockHistoryDocs = await sanityClient.fetch(
    '*[_type == "stockHistory" && product._ref == $productId]._id',
    { productId: id }
  )

  let transaction = sanityClient.transaction()
  
  stockHistoryDocs.forEach((docId: string) => {
    transaction = transaction.delete(docId)
  })
  
  return transaction.delete(id).commit()
}

export async function updateStock(
  productId: string,
  type: 'add' | 'remove',
  quantity: number,
  note?: string
) {
  const product = await getProductById(productId)
  if (!product) throw new Error('Product not found')
 
  const stockBefore = product.stock ?? 0
  const stockAfter =
    type === 'add' ? stockBefore + quantity : Math.max(0, stockBefore - quantity)
 
  await sanityClient.patch(productId).set({ stock: stockAfter }).commit()
 
  await sanityClient.create({
    _type: 'stockHistory',
    product: { _type: 'reference', _ref: productId },
    type,
    quantity,
    stockBefore,
    stockAfter,
    note: note || '',
    updatedAt: new Date().toISOString(),
  })
 
  return { stockBefore, stockAfter }
}
 
export async function getStockHistory(productId?: string) {
  const filter = productId
    ? `*[_type == "stockHistory" && product._ref == $productId]`
    : `*[_type == "stockHistory"]`
 
  return sanityClient.fetch(
    `${filter} | order(updatedAt desc) [0...100] {
      _id, type, quantity, stockBefore, stockAfter, note, updatedAt,
      product-> { _id, name }
    }`,
    productId ? { productId } : {}
  )
}