'use client'

import { useState, FormEvent } from 'react'
import { useRouter } from 'next/navigation'

export default function LoginPage() {
  const router = useRouter()
  const [error, setError]     = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError('')
    setLoading(true)

    const form = new FormData(e.currentTarget)
    const res  = await fetch('/api/admin/login', {
      method : 'POST',
      headers: { 'Content-Type': 'application/json' },
      body   : JSON.stringify({
        username: form.get('username'),
        password: form.get('password'),
      }),
    })

    setLoading(false)
    if (res.ok) {
      router.push('/admin/dashboard')
    } else {
      const data = await res.json()
      setError(data.message || 'Invalid credentials')
    }
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-[#f5f4f0] p-4 font-['DM_Sans']">
      <div className="w-full max-w-[400px] bg-white rounded-2xl border border-[#e8e6e0] shadow-[0_2px_24px_rgba(0,0,0,0.07)] p-8 md:p-10">
        <div className="mb-8">
          <div className="w-10 h-10 rounded-xl bg-[#1a1a1a] flex items-center justify-center text-white text-xl mb-4">
            ⚡
          </div>
          <h1 className="text-xl font-semibold text-[#111] m-0">
            Store Admin
          </h1>
          <p className="text-sm text-gray-400 mt-1.5 m-0">
            Sign in to manage your store
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1.5">
              Username
            </label>
            <input
              name="username"
              type="text"
              required
              autoFocus
              className="w-full px-3.5 py-2.5 bg-[#fafaf8] border border-[#e0ddd8] rounded-lg text-sm text-[#111] outline-none focus:border-[#111] focus:ring-1 focus:ring-[#111] transition-all"
              placeholder="admin"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1.5">
              Password
            </label>
            <input
              name="password"
              type="password"
              required
              className="w-full px-3.5 py-2.5 bg-[#fafaf8] border border-[#e0ddd8] rounded-lg text-sm text-[#111] outline-none focus:border-[#111] focus:ring-1 focus:ring-[#111] transition-all"
              placeholder="••••••••"
            />
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-600 text-xs p-3 rounded-lg">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-[#1a1a1a] text-white rounded-lg text-sm font-semibold hover:bg-black disabled:bg-gray-200 disabled:text-gray-400 disabled:cursor-not-allowed transition-all"
          >
            {loading ? 'Signing in…' : 'Sign in'}
          </button>
        </form>
      </div>
    </main>
  )
}