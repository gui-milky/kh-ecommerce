'use client'
import { createContext, useContext, useState, useEffect, ReactNode } from 'react'

type Product = {
  name: ReactNode
  price: number
  id: number
}

type CartContextType = {
  cartItems: Product[]
  addToCart: (product: Product) => void
  removeFromCart: (id: number) => void // 1. Add this type
  clearCart: () => void
  loading: boolean
}

const CartContext = createContext<CartContextType | undefined>(undefined)

export function CartProvider({ children }: { children: ReactNode }) {
  const [cartItems, setCartItems] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    try {
      const stored = localStorage.getItem('cart')
      if (stored) {
        setCartItems(JSON.parse(stored))
      }
    } catch (error) {
      console.error("Failed to load cart", error)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    if (!loading) { 
        localStorage.setItem('cart', JSON.stringify(cartItems))
    }
  }, [cartItems, loading])

  function addToCart(product: Product) {
    setCartItems(prev => [...prev, product])
  }

  // 2. Add this function to handle removing items by ID
  function removeFromCart(id: number) {
    setCartItems(prev => prev.filter(item => item.id !== id))
  }

  function clearCart() {
    setCartItems([])
  }

  // 3. Include removeFromCart in the value
  return (
    <CartContext.Provider value={{ cartItems, addToCart, removeFromCart, clearCart, loading }}>
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) throw new Error('useCart must be used within a CartProvider')
  return context
}