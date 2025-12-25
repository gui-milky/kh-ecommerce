'use client'
import { createContext, useContext, useState, useEffect, ReactNode } from 'react'

type Product = {
  price: number
  id: number
  // ... other fields
}

type CartContextType = {
  cartItems: Product[]
  addToCart: (product: Product) => void
  clearCart: () => void
  loading: boolean // <-- Add loading state type
}

const CartContext = createContext<CartContextType | undefined>(undefined)

export function CartProvider({ children }: { children: ReactNode }) {
  const [cartItems, setCartItems] = useState<Product[]>([])
  const [loading, setLoading] = useState(true) // <-- Initialize loading as true

  // Load cart from localStorage on first render
  useEffect(() => {
    try {
      const stored = localStorage.getItem('cart')
      if (stored) {
        setCartItems(JSON.parse(stored))
      }
    } catch (error) {
      console.error("Failed to load cart from localStorage", error)
    } finally {
      setLoading(false) // <-- Set loading to false once complete
    }
  }, [])

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    // Only save if we are past the initial loading phase
    if (!loading) { 
        localStorage.setItem('cart', JSON.stringify(cartItems))
    }
  }, [cartItems, loading]) // Depend on loading as well

  function addToCart(product: Product) {
    setCartItems(prev => [...prev, product])
  }

  function clearCart() {
    setCartItems([])
    // The second useEffect handles the localStorage removal now
  }

  // Include loading in the provided value
  return (
    <CartContext.Provider value={{ cartItems, addToCart, clearCart, loading }}>
      {children}
    </CartContext.Provider>
  )
}
// ... useCart function remains the same
export function useCart() {
  const context = useContext(CartContext)
  if (!context) throw new Error('useCart must be used within a CartProvider')
  return context
}
