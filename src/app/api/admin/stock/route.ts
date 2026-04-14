// src/app/api/admin/stock/route.ts

import { NextRequest, NextResponse } from 'next/server'
import { isAuthenticated } from '../../../../sanity/lib/auth'
import { updateStock, getStockHistory } from '../../../../sanity/lib/queries'

// GET /api/admin/stock?productId=xxx  (all history or filtered)
export async function GET(req: NextRequest) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 })
  }

  const productId = req.nextUrl.searchParams.get('productId') || undefined
  const history   = await getStockHistory(productId)
  return NextResponse.json(history)
}

// POST /api/admin/stock  { productId, type, quantity, note }
export async function POST(req: NextRequest) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 })
  }

  const { productId, type, quantity, note } = await req.json()

  if (!productId || !type || !quantity) {
    return NextResponse.json({ message: 'Missing fields' }, { status: 400 })
  }

  const result = await updateStock(productId, type, Number(quantity), note)
  return NextResponse.json(result)
}