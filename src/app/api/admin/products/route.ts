// src/app/api/admin/products/route.ts

import { NextRequest, NextResponse } from 'next/server'
import { isAuthenticated } from '../../../../sanity/lib/auth'
import { getAllProducts, createProduct } from '../../../../sanity/lib/queries'

export async function GET() {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 })
  }

  const products = await getAllProducts()
  return NextResponse.json(products)
}

export async function POST(req: NextRequest) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 })
  }

  const body = await req.json()
  const product = await createProduct(body)
  return NextResponse.json(product, { status: 201 })
}