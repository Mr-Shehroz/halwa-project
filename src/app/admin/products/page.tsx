'use client'

import { useEffect, useState } from 'react'

interface Product {
  _id: string
  name: string
  description?: string
  price: number
  stock: number
  isActive: boolean
}

const emptyForm = { name: '', description: '', price: '', stock: '0', isActive: true }

export default function ProductsPage() {
  const [products, setProducts]       = useState<Product[]>([])
  const [loading, setLoading]         = useState(true)
  const [showForm, setShowForm]       = useState(false)
  const [editProduct, setEditProduct] = useState<Product | null>(null)
  const [form, setForm]               = useState(emptyForm)
  const [saving, setSaving]           = useState(false)
  const [error, setError]             = useState('')
  const [search, setSearch]           = useState('')
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null)

  async function loadProducts() {
    setLoading(true)
    const res  = await fetch('/api/admin/products')
    const data = await res.json()
    setProducts(data)
    setLoading(false)
  }

  useEffect(() => { loadProducts() }, [])

  function openAdd() {
    setEditProduct(null)
    setForm(emptyForm)
    setError('')
    setShowForm(true)
  }

  function openEdit(p: Product) {
    setEditProduct(p)
    setForm({
      name: p.name, description: p.description || '',
      price: String(p.price), stock: String(p.stock),
      isActive: p.isActive,
    })
    setError('')
    setShowForm(true)
  }

  async function handleSave() {
    if (!form.name || !form.price) { setError('Name and price are required'); return }
    setSaving(true); setError('')

    const body = {
      name: form.name, description: form.description,
      price: Number(form.price), stock: Number(form.stock),
      isActive: form.isActive,
    }

    const res = editProduct
      ? await fetch(`/api/admin/products/${editProduct._id}`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
      : await fetch('/api/admin/products', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })

    setSaving(false)
    if (res.ok) { setShowForm(false); loadProducts() }
    else setError('Failed to save product')
  }

  async function handleDelete(id: string) {
    await fetch(`/api/admin/products/${id}`, { method: 'DELETE' })
    setConfirmDelete(null)
    loadProducts()
  }

  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
        <div>
          <h1 className="text-2xl md:text-[26px] font-semibold text-[#111] m-0">Products</h1>
          <p className="text-sm text-gray-700 mt-1">{products.length} total products</p>
        </div>
        <button onClick={openAdd} className="px-4 py-2 bg-[#1a1a1a] text-white rounded-lg text-sm font-semibold hover:bg-black transition-colors whitespace-nowrap">
          + Add Product
        </button>
      </div>

      {/* Search */}
      <input
        value={search}
        onChange={e => setSearch(e.target.value)}
        placeholder="Search products…"
        className="w-full sm:max-w-xs px-3.5 py-2.5 bg-white border border-[#e0ddd8] rounded-lg text-sm text-[#111] outline-none focus:border-[#111]"
      />

      {/* Table Container - Scrollable on Mobile */}
      <div className="bg-white border border-[#e8e6e0] rounded-xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[600px]">
            <thead>
              <tr className="border-b border-[#f0ede8] bg-[#fafaf8]">
                {['Product', 'Price', 'Stock', 'Status', 'Actions'].map(h => (
                  <th key={h} className="px-4 py-3 text-xs font-medium text-gray-800 uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#f5f4f0]">
              {loading ? (
                <tr><td colSpan={5} className="p-8 text-center text-gray-700 text-sm">Loading…</td></tr>
              ) : filtered.length === 0 ? (
                <tr><td colSpan={5} className="p-8 text-center text-gray-700 text-sm">No products found</td></tr>
              ) : filtered.map((p) => (
                <tr key={p._id} className="hover:bg-[#fafaf8] transition-colors group">
                  <td className="px-4 py-3.5">
                    <div className="font-medium text-[#111] text-sm">{p.name}</div>
                    {p.description && <div className="text-xs text-gray-800 mt-0.5 max-w-[200px] truncate">{p.description}</div>}
                  </td>
                  <td className="px-4 py-3.5 text-sm text-[#333] font-['DM_Mono']">${p.price.toFixed(2)}</td>
                  <td className="px-4 py-3.5">
                    <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium font-['DM_Mono'] border ${
                      p.stock === 0 ? 'bg-red-50 text-red-600 border-red-200' : 
                      p.stock <= 5 ? 'bg-amber-50 text-amber-600 border-amber-200' : 
                      'bg-green-50 text-green-600 border-green-200'
                    }`}>
                      {p.stock}
                    </span>
                  </td>
                  <td className="px-4 py-3.5">
                    <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium border ${
                      p.isActive ? 'bg-green-50 text-green-600 border-green-200' : 'bg-gray-100 text-gray-400 border-gray-200'
                    }`}>
                      {p.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-2">
                      <button onClick={() => openEdit(p)} className="px-3 py-1 bg-white border border-[#e0ddd8] rounded text-xs font-medium text-gray-600 hover:bg-gray-50">Edit</button>
                      <button onClick={() => setConfirmDelete(p._id)} className="px-3 py-1 bg-white border border-red-100 rounded text-xs font-medium text-red-600 hover:bg-red-50">Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add/Edit Modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/30 backdrop-blur-sm" onClick={() => setShowForm(false)}>
          <div className="bg-white border border-[#e8e6e0] rounded-2xl w-full max-w-lg shadow-xl max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
            <div className="p-6 md:p-8">
              <h2 className="text-lg font-semibold text-[#111] mb-6">
                {editProduct ? 'Edit Product' : 'Add Product'}
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="md:col-span-2">
                  <label className="block text-xs font-medium text-gray-800 mb-1.5">Name *</label>
                  <input value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} className="w-full px-3 py-2 bg-[#fafaf8] border border-[#e0ddd8] rounded-lg text-sm outline-none focus:border-[#111]" placeholder="Product name" />
                </div>
                
                <div className="md:col-span-2">
                  <label className="block text-xs font-medium text-gray-800 mb-1.5">Description</label>
                  <textarea value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} className="w-full px-3 py-2 bg-[#fafaf8] border border-[#e0ddd8] rounded-lg text-sm outline-none focus:border-[#111] h-20 resize-none" placeholder="Optional description" />
                </div>
                
                <div>
                  <label className="block text-xs font-medium text-gray-800 mb-1.5">Price *</label>
                  <input type="number" value={form.price} onChange={e => setForm(f => ({ ...f, price: e.target.value }))} className="w-full px-3 py-2 bg-[#fafaf8] border border-[#e0ddd8] rounded-lg text-sm outline-none focus:border-[#111]" placeholder="0.00" min="0" step="0.01" />
                </div>
                
                <div>
                  <label className="block text-xs font-medium text-gray-800 mb-1.5">Initial Stock</label>
                  <input type="number" value={form.stock} onChange={e => setForm(f => ({ ...f, stock: e.target.value }))} className="w-full px-3 py-2 bg-[#fafaf8] border border-[#e0ddd8] rounded-lg text-sm outline-none focus:border-[#111]" placeholder="0" min="0" disabled={!!editProduct} />
                </div>
                
                <div className="md:col-span-2">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" checked={form.isActive} onChange={e => setForm(f => ({ ...f, isActive: e.target.checked }))} className="rounded border-gray-300 text-[#111] focus:ring-[#111]" />
                    <span className="text-sm text-gray-600">Active (visible in store)</span>
                  </label>
                </div>
              </div>

              {error && <div className="text-red-600 text-xs mt-4">{error}</div>}

              <div className="flex flex-col-reverse sm:flex-row gap-3 mt-8 justify-end">
                <button onClick={() => setShowForm(false)} className="px-4 py-2 bg-white border border-[#e0ddd8] text-gray-600 rounded-lg text-sm font-medium hover:bg-gray-50">Cancel</button>
                <button onClick={handleSave} disabled={saving} className="px-4 py-2 bg-[#1a1a1a] text-white rounded-lg text-sm font-medium hover:bg-black disabled:bg-gray-200 disabled:text-gray-400">
                  {saving ? 'Saving…' : editProduct ? 'Save Changes' : 'Add Product'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Delete confirm */}
      {confirmDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/30 backdrop-blur-sm" onClick={() => setConfirmDelete(null)}>
          <div className="bg-white border border-[#e8e6e0] rounded-2xl w-full max-w-sm shadow-xl p-6" onClick={e => e.stopPropagation()}>
            <h2 className="text-base font-semibold text-[#111] mb-2">Delete product?</h2>
            <p className="text-sm text-gray-500 mb-6">This action cannot be undone.</p>
            <div className="flex gap-3 justify-end">
              <button onClick={() => setConfirmDelete(null)} className="px-4 py-2 bg-white border border-[#e0ddd8] text-gray-600 rounded-lg text-sm font-medium hover:bg-gray-50">Cancel</button>
              <button onClick={() => handleDelete(confirmDelete)} className="px-4 py-2 bg-red-600 text-white rounded-lg text-sm font-medium hover:bg-red-700">Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}