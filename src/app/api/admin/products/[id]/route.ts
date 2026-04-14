// src/app/api/admin/products/[id]/route.ts

import { NextRequest, NextResponse } from 'next/server'
import { isAuthenticated } from '../../../../../sanity/lib/auth'
import { updateProduct, deleteProduct } from '../../../../../sanity/lib/queries'

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 })
  }
  const { id } = await params
  const body    = await req.json()
  const updated = await updateProduct(id, body)
  return NextResponse.json(updated)
}

export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 })
  }
  const { id } = await params
  await deleteProduct(id)
  return NextResponse.json({ ok: true })
}