'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'

interface Product {
  _id: string
  name: string
  stock: number
  price: number
  isActive: boolean
}

export default function DashboardPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading]   = useState(true)

  useEffect(() => {
    fetch('/api/admin/products')
      .then(r => r.json())
      .then(data => { setProducts(data); setLoading(false) })
  }, [])

  const totalProducts  = products.length
  const activeProducts = products.filter(p => p.isActive).length
  const lowStock       = products.filter(p => p.stock <= 5).length
  const outOfStock     = products.filter(p => p.stock === 0).length

  const stats = [
    { label: 'Total Products', value: totalProducts,  accent: 'text-[#111]',    bg: 'bg-[#f5f4f0]', border: 'border-[#e0ddd8]' },
    { label: 'Active',         value: activeProducts, accent: 'text-green-600', bg: 'bg-green-50',   border: 'border-green-200' },
    { label: 'Low Stock (≤5)', value: lowStock,       accent: 'text-amber-600', bg: 'bg-amber-50',   border: 'border-amber-200' },
    { label: 'Out of Stock',   value: outOfStock,     accent: 'text-red-600',   bg: 'bg-red-50',     border: 'border-red-200' },
  ]

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl md:text-[26px] font-semibold text-[#111] m-0">Dashboard</h1>
        <p className="text-sm text-gray-400 mt-1.5">Overview of your store</p>
      </div>

      {/* Stats Grid: 1 col mobile, 2 col tablet, 4 col desktop */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map(s => (
          <div key={s.label} className={`${s.bg} border ${s.border} rounded-xl p-5 flex flex-col justify-between h-full`}>
            <div className={`text-3xl font-semibold ${s.accent} font-['DM_Mono']`}>
              {loading ? '—' : s.value}
            </div>
            <div className="text-xs text-gray-500 mt-2 font-medium">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Low stock alerts */}
      <div>
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-4 gap-2">
          <h2 className="text-base font-medium text-[#333] m-0">Low Stock Alerts</h2>
          <Link href="/admin/stock" className="text-sm text-[#111] font-medium hover:underline decoration-1 underline-offset-2">
            Manage stock →
          </Link>
        </div>
        
        <div className="bg-white rounded-xl border border-[#e8e6e0] overflow-hidden">
          {loading ? (
            <div className="p-6 text-center text-gray-400 text-sm animate-pulse">Loading…</div>
          ) : products.filter(p => p.stock <= 5).length === 0 ? (
            <div className="p-6 text-center text-gray-400 text-sm">
              ✓ All products have sufficient stock
            </div>
          ) : (
            <div className="divide-y divide-[#f5f4f0]">
              {products.filter(p => p.stock <= 5).map((p) => (
                <div key={p._id} className="flex flex-col sm:flex-row sm:justify-between sm:items-center p-4 gap-2">
                  <span className="text-sm text-[#333] font-medium truncate">{p.name}</span>
                  <span className={`self-start sm:self-auto inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium font-['DM_Mono'] border ${
                    p.stock === 0 
                      ? 'bg-red-50 text-red-600 border-red-200' 
                      : 'bg-amber-50 text-amber-600 border-amber-200'
                  }`}>
                    {p.stock === 0 ? 'Out of stock' : `${p.stock} left`}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Quick links */}
      <div className="flex flex-wrap gap-3">
        <Link href="/admin/products" className="flex-1 min-w-[140px] px-5 py-2.5 bg-white border border-[#e8e6e0] rounded-lg text-sm font-medium text-[#333] hover:bg-gray-50 transition-colors text-center">
          ▦ Manage Products
        </Link>
        <Link href="/admin/stock" className="flex-1 min-w-[140px] px-5 py-2.5 bg-white border border-[#e8e6e0] rounded-lg text-sm font-medium text-[#333] hover:bg-gray-50 transition-colors text-center">
          ↕ Update Stock
        </Link>
      </div>
    </div>
  )
}