'use client'
import { useEffect } from 'react'
import { useCart } from '../context/CartContext'
import { supabase } from '../../supabaseClient'

export default function Success() {
  const { cartItems, clearCart } = useCart()

  useEffect(() => {
    async function saveOrder() {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) return

      const total = cartItems.reduce((sum, item) => sum + item.price, 0)

      await supabase.from('orders').insert([
        { user_id: user.id, items: cartItems, total }
      ])

      clearCart()
      localStorage.removeItem('cart')
    }

    saveOrder()
  }, [])

  return (
    <div className="success-container">
      <h1 className="success-title">✅ Payment Successful!</h1>
      <p className="success-message">Your order has been saved. Thank you for shopping with Yoeyar!</p>
      <a href="/" className="success-button">Back to Home</a>
    </div>
  )
}
