// src/app/admin/404.tsx
'use client'

import Link from 'next/link'

export default function NotFoundPage() {
  return (
    <div style={{ 
      display: 'flex', 
      flexDirection: 'column', 
      alignItems: 'center', 
      justifyContent: 'center', 
      minHeight: '80vh', // Adjusts to fill most of the screen vertically
      textAlign: 'center',
      padding: '20px'
    }}>
      
      {/* Large Error Code */}
      <h1 style={{ 
        fontSize: '120px', 
        fontWeight: 700, 
        color: '#e5e5e5', // Light grey to match the subtle theme
        margin: 0, 
        lineHeight: 1,
        fontFamily: "'DM Mono', monospace" // Matches your stats font
      }}>
        404
      </h1>

      {/* Main Message */}
      <h2 style={{ 
        fontSize: '24px', 
        fontWeight: 600, 
        color: '#111', 
        marginTop: '10px',
        marginBottom: '12px'
      }}>
        Page Not Found
      </h2>

      {/* Subtext */}
      <p style={{ 
        color: '#888', 
        fontSize: '16px', 
        maxWidth: '400px',
        marginBottom: '32px',
        lineHeight: 1.5
      }}>
        The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
      </p>

      {/* Action Buttons - Matching Dashboard Style */}
      <div style={{ display: 'flex', gap: '12px' }}>
        <Link href="/admin/dashboard" style={{
          padding: '11px 24px', 
          background: '#111', // Dark button for primary action
          border: '1px solid #111',
          borderRadius: '10px', 
          color: '#fff', 
          textDecoration: 'none', 
          fontSize: '14px', 
          fontWeight: 500,
          transition: 'opacity 0.2s'
        }}
        onMouseOver={(e) => e.currentTarget.style.opacity = '0.8'}
        onMouseOut={(e) => e.currentTarget.style.opacity = '1'}
        >
          ← Back to Dashboard
        </Link>
        
        <Link href="/admin/products" style={{
          padding: '11px 24px', 
          background: '#fff', 
          border: '1px solid #e8e6e0', // Matches your "Manage Products" button
          borderRadius: '10px', 
          color: '#333', 
          textDecoration: 'none', 
          fontSize: '14px', 
          fontWeight: 500,
          transition: 'background 0.2s'
        }}
        onMouseOver={(e) => e.currentTarget.style.background = '#f9f9f9'}
        onMouseOut={(e) => e.currentTarget.style.background = '#fff'}
        >
          View Products
        </Link>
      </div>

    </div>
  )
}