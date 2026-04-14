import { type SchemaTypeDefinition } from 'sanity'
import { product } from './product'
import { stockHistory } from './stockHistory'

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [product,stockHistory],
}
