// src/app/api/admin/logout/route.ts

import { NextResponse } from 'next/server'
import { clearSession } from '../../../../sanity/lib/auth'

export async function POST() {
  await clearSession()
  return NextResponse.json({ ok: true })
}