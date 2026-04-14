// src/app/api/admin/login/route.ts

import { NextRequest, NextResponse } from 'next/server'
import { validateCredentials, setSession } from '../../../../sanity/lib/auth'

export async function POST(req: NextRequest) {
  const { username, password } = await req.json()

  if (!validateCredentials(username, password)) {
    return NextResponse.json(
      { message: 'Invalid username or password' },
      { status: 401 }
    )
  }

  await setSession()
  return NextResponse.json({ ok: true })
}