'use client'

import { useEffect, useState } from 'react'

interface Product {
  _id: string
  name: string
  stock: number
}

interface HistoryEntry {
  _id: string
  type: 'add' | 'remove'
  quantity: number
  stockBefore: number
  stockAfter: number
  note: string
  updatedAt: string
  product: { _id: string; name: string }
}

export default function StockPage() {
  const [products, setProducts]     = useState<Product[]>([])
  const [history, setHistory]       = useState<HistoryEntry[]>([])
  const [loading, setLoading]       = useState(true)
  const [selectedId, setSelectedId] = useState('')
  const [type, setType]             = useState<'add' | 'remove'>('add')
  const [quantity, setQuantity]     = useState('1')
  const [note, setNote]             = useState('')
  const [saving, setSaving]         = useState(false)
  const [error, setError]           = useState('')
  const [success, setSuccess]       = useState('')
  const [filterProduct, setFilterProduct] = useState('')

  async function loadData() {
    const [pRes, hRes] = await Promise.all([
      fetch('/api/admin/products'),
      fetch('/api/admin/stock'),
    ])
    setProducts(await pRes.json())
    setHistory(await hRes.json())
    setLoading(false)
  }

  useEffect(() => { loadData() }, [])

  async function handleSubmit() {
    if (!selectedId) { setError('Please select a product'); return }
    if (!quantity || Number(quantity) < 1) { setError('Quantity must be at least 1'); return }
    setSaving(true); setError(''); setSuccess('')

    const res = await fetch('/api/admin/stock', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ productId: selectedId, type, quantity: Number(quantity), note }),
    })

    setSaving(false)
    if (res.ok) {
      const { stockBefore, stockAfter } = await res.json()
      setSuccess(`Stock updated: ${stockBefore} → ${stockAfter}`)
      setQuantity('1'); setNote('')
      loadData()
    } else {
      setError('Failed to update stock')
    }
  }

  const selectedProduct = products.find(p => p._id === selectedId)
  const filteredHistory = filterProduct
    ? history.filter(h => h.product?._id === filterProduct)
    : history

  function fmt(dateStr: string) {
    return new Date(dateStr).toLocaleString('en-US', {
      month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit',
    })
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl md:text-[26px] font-semibold text-[#111] m-0">Stock Management</h1>
        <p className="text-sm text-gray-400 mt-1">Add or remove stock and view history</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">

        {/* Update Stock Form */}
        <div className="lg:col-span-1 bg-white border border-[#e8e6e0] rounded-xl p-6 shadow-sm">
          <h2 className="text-base font-medium text-[#333] mb-5">Update Stock</h2>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-gray-400 mb-1.5">Product</label>
              <select value={selectedId} onChange={e => setSelectedId(e.target.value)} className="w-full px-3 py-2 bg-[#fafaf8] border border-[#e0ddd8] rounded-lg text-sm text-[#111] outline-none focus:border-[#111]">
                <option value="">Select a product…</option>
                {products.map(p => (
                  <option key={p._id} value={p._id}>{p.name} (stock: {p.stock})</option>
                ))}
              </select>
            </div>

            {selectedProduct && (
              <div className="p-3 bg-[#fafaf8] border border-[#e8e6e0] rounded-lg text-sm flex items-center justify-between">
                <span className="text-gray-400">Current stock:</span>
                <span className={`font-['DM_Mono'] font-medium ${
                  selectedProduct.stock === 0 ? 'text-red-600' : 
                  selectedProduct.stock <= 5 ? 'text-amber-600' : 'text-green-600'
                }`}>
                  {selectedProduct.stock} units
                </span>
              </div>
            )}

            {/* Type toggle */}
            <div>
              <label className="block text-xs font-medium text-gray-400 mb-1.5">Action</label>
              <div className="flex gap-2">
                {(['add', 'remove'] as const).map(t => (
                  <button key={t} onClick={() => setType(t)} className={`flex-1 py-2 border rounded-lg text-sm font-medium transition-all ${
                    type === t 
                      ? (t === 'add' ? 'bg-green-50 border-green-200 text-green-600' : 'bg-red-50 border-red-200 text-red-600') 
                      : 'bg-[#fafaf8] border-[#e0ddd8] text-gray-400 hover:bg-gray-50'
                  }`}>
                    {t === 'add' ? '+ Add' : '− Remove'}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-400 mb-1.5">Quantity</label>
              <input type="number" value={quantity} onChange={e => setQuantity(e.target.value)} min="1" className="w-full px-3 py-2 bg-[#fafaf8] border border-[#e0ddd8] rounded-lg text-sm text-[#111] outline-none focus:border-[#111]" />
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-400 mb-1.5">Note (optional)</label>
              <input value={note} onChange={e => setNote(e.target.value)} className="w-full px-3 py-2 bg-[#fafaf8] border border-[#e0ddd8] rounded-lg text-sm text-[#111] outline-none focus:border-[#111]" placeholder="e.g. Restock from supplier" />
            </div>

            {error && (
              <div className="text-red-600 text-xs p-3 bg-red-50 border border-red-200 rounded-lg">{error}</div>
            )}
            {success && (
              <div className="text-green-600 text-xs p-3 bg-green-50 border border-green-200 rounded-lg">✓ {success}</div>
            )}

            <button onClick={handleSubmit} disabled={saving} className="w-full py-2.5 bg-[#1a1a1a] text-white rounded-lg text-sm font-semibold hover:bg-black disabled:bg-gray-200 disabled:text-gray-400 transition-all">
              {saving ? 'Updating…' : 'Update Stock'}
            </button>
          </div>
        </div>

        {/* History */}
        <div className="lg:col-span-2 bg-white border border-[#e8e6e0] rounded-xl p-6 shadow-sm flex flex-col h-[600px] lg:h-auto">
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-4 gap-3">
            <h2 className="text-base font-medium text-[#333] m-0">Stock History</h2>
            <select value={filterProduct} onChange={e => setFilterProduct(e.target.value)}
              className="px-3 py-1.5 bg-[#fafaf8] border border-[#e0ddd8] rounded-lg text-xs text-[#111] outline-none w-full sm:w-auto">
              <option value="">All products</option>
              {products.map(p => <option key={p._id} value={p._id}>{p.name}</option>)}
            </select>
          </div>

          <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar">
            {loading ? (
              <div className="text-center text-gray-300 text-sm py-8">Loading…</div>
            ) : filteredHistory.length === 0 ? (
              <div className="text-center text-gray-300 text-sm py-8">No history yet</div>
            ) : filteredHistory.map((h, i) => (
              <div key={h._id} className={`flex gap-4 items-start py-3 ${i < filteredHistory.length - 1 ? 'border-b border-[#f5f4f0]' : ''}`}>
                <div className={`w-8 h-8 rounded-lg flex-shrink-0 flex items-center justify-center text-sm font-bold border ${
                  h.type === 'add' ? 'bg-green-50 text-green-600 border-green-200' : 'bg-red-50 text-red-600 border-red-200'
                }`}>
                  {h.type === 'add' ? '+' : '−'}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-baseline">
                    <span className="text-sm font-medium text-[#222] truncate">{h.product?.name || 'Unknown'}</span>
                    <span className="text-[10px] text-gray-700 ml-2 whitespace-nowrap">{fmt(h.updatedAt)}</span>
                  </div>
                  <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 items-center">
                    <span className={`text-xs font-['DM_Mono'] ${h.type === 'add' ? 'text-green-600' : 'text-red-600'}`}>
                      {h.type === 'add' ? '+' : '-'}{h.quantity} units
                    </span>
                    <span className="text-xs text-gray-800 font-['DM_Mono']">
                      {h.stockBefore} → {h.stockAfter}
                    </span>
                    {h.note && (
                      <span className="text-lg text-gray-800 italic truncate max-w-full">"{h.note}"</span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}