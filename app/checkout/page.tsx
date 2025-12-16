'use client'
import { useCart } from '../context/CartContext'
import { supabase } from '../../supabaseClient'

export default function Checkout() {
  const { cartItems, clearCart } = useCart()

  async function handleCheckout() {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) {
      alert('You must be logged in to checkout.')
      return
    }

    const res = await fetch('/api/checkout', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ items: cartItems, userId: user.id }),
    })

    if (!res.ok) {
    const err = await res.json()
    alert(`Checkout failed: ${err.error}`)
    return
    }

    const { url } = await res.json()
    window.location.href = url // redirect to Stripe checkout
  }

  return (
    <div>
      <h1>Checkout</h1>
      <button onClick={handleCheckout}>Pay with Stripe</button>
    </div>
  )
}
