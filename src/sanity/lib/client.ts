import { createClient } from '@sanity/client'
import imageUrlBuilder from '@sanity/image-url'
 
export const sanityClient = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  apiVersion: '2024-01-01',
  useCdn: false, // false so mutations reflect immediately
  token: process.env.SANITY_API_TOKEN, // Write token for mutations
})
 
const builder = imageUrlBuilder(sanityClient)
 
export function urlFor(source: any) {
  return builder.image(source)
}