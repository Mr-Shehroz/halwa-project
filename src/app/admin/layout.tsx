'use client'

import { usePathname, useRouter } from 'next/navigation'
import Link from 'next/link'
import { useState } from 'react'

const navLinks = [
  { href: '/admin/dashboard', label: 'Dashboard', icon: '◈' },
  { href: '/admin/products',  label: 'Products',  icon: '▦' },
  { href: '/admin/stock',     label: 'Stock',     icon: '↕' },
]

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const router   = useRouter()
  const [loggingOut, setLoggingOut] = useState(false)

  // Allow login page to render without layout
  if (pathname === '/admin/login') return <>{children}</>

  async function handleLogout() {
    setLoggingOut(true)
    await fetch('/api/admin/logout', { method: 'POST' })
    router.push('/admin/login')
  }

  return (
    <div className="flex min-h-screen bg-[#f5f4f0] font-['DM_Sans']">
      {/* Sidebar - Desktop */}
      <aside className="hidden md:flex w-64 flex-col border-r border-[#e8e6e0] bg-white sticky top-0 h-screen z-20">
        <SidebarContent 
          pathname={pathname} 
          loggingOut={loggingOut} 
          onLogout={handleLogout} 
        />
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 md:p-10 pb-24 md:pb-10 overflow-x-hidden">
        {children}
      </main>

      {/* Bottom Nav - Mobile */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-[#e8e6e0] flex justify-around items-center h-16 z-30 px-2 safe-area-pb">
        {navLinks.map(({ href, label, icon }) => {
          const active = pathname.startsWith(href)
          return (
            <Link key={href} href={href} className={`flex flex-col items-center justify-center w-full h-full space-y-1 ${active ? 'text-[#111]' : 'text-gray-400'}`}>
              <span className="text-lg">{icon}</span>
              <span className="text-[10px] font-medium">{label}</span>
            </Link>
          )
        })}
        <button onClick={handleLogout} className="flex flex-col items-center justify-center w-full h-full space-y-1 text-gray-400">
           <span className="text-lg">↩</span>
           <span className="text-[10px] font-medium">Exit</span>
        </button>
      </nav>
    </div>
  )
}

// Reusable Sidebar Content for Desktop
function SidebarContent({ pathname, loggingOut, onLogout }: { pathname: string, loggingOut: boolean, onLogout: () => void }) {
  return (
    <>
      <div className="px-6 py-8 border-b border-[#f0ede8]">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-9 h-9 rounded-xl bg-[#1a1a1a] flex items-center justify-center text-white text-lg shadow-sm">
            ⚡
          </div>
          <div>
            <div className="text-[15px] font-semibold text-[#111] leading-tight">Store Admin</div>
            <div className="text-xs text-gray-600 mt-0.5">Management Panel</div>
          </div>
        </div>
      </div>

      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {[
          { href: '/admin/dashboard', label: 'Dashboard', icon: '◈' },
          { href: '/admin/products',  label: 'Products',  icon: '▦' },
          { href: '/admin/stock',     label: 'Stock',     icon: '↕' },
        ].map(({ href, label, icon }) => {
          const active = pathname.startsWith(href)
          return (
            <Link key={href} href={href} className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${active ? 'bg-[#f0ede8] text-[#111] font-medium' : 'text-gray-500 hover:bg-gray-50'}`}>
              <span className="text-base">{icon}</span>
              {label}
            </Link>
          )
        })}
      </nav>

      <div className="p-3 border-t border-[#f0ede8]">
        <button
          onClick={onLogout}
          disabled={loggingOut}
          className="w-full flex items-center gap-2 px-3 py-2.5 text-sm text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors disabled:opacity-50"
        >
          <span>↩</span>
          {loggingOut ? 'Logging out…' : 'Logout'}
        </button>
      </div>
    </>
  )
}