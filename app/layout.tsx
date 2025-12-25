'use client'
import './globals.css'
import Link from 'next/link'
import { ReactNode, useEffect, useState } from 'react'
import { CartProvider } from './context/CartContext'
import { supabase } from '../supabaseClient'


export default function RootLayout({ children }: { children: ReactNode }) {
  const [userEmail, setUserEmail] = useState<string | null>(null)
  

  useEffect(() => {
    async function getUser() {
      const { data: { user } } = await supabase.auth.getUser()
      if (user) setUserEmail(user.email ? user.email : null)
    }
    getUser()
  }, [])

  async function handleLogout() {
    await supabase.auth.signOut()
    setUserEmail(null) // clear UI
    
    // optional: clear cart too
    localStorage.removeItem('cart')
  }

  
  return (
    <html lang="en">
      <body>
        <h1 >   Welcome to "Yoeyar" E-commerce! </h1>
        <p>  powered by: Geeks</p>
        <CartProvider>
          <nav style={{ padding: '10px', background: '#eee' }}>
            <Link href="/" style={{ marginRight: '15px' }}>Home</Link>
            <Link href="/login" style={{ marginRight: '15px' }}>Login</Link>
            <Link href="/cart" style={{ marginRight: '15px' }}>Cart</Link>
            <Link href="/checkout" style={{ marginRight: '15px' }}>Checkout</Link>
            <Link href="/orders" style={{ marginRight: '15px' }}>Orders</Link>
            {userEmail && <span style={{ marginLeft: '20px' }}>Logged in as {userEmail}<button onClick={handleLogout} style={{ marginLeft: '10px' }}>
                  Logout
                </button></span>}
            
          </nav>
          <main>{children}</main>
        </CartProvider>
      </body>
    </html>
  )
}
