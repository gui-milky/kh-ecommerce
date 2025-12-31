'use client'
import { useCart } from '../context/CartContext'
import { supabase } from '../../supabaseClient'

export default function Checkout() {
  const { cartItems, clearCart, loading } = useCart()

  // 1. Group items so the summary looks clean
  const groupedItems = cartItems.reduce((acc, item) => {
    const existingItem = acc.find((i) => i.id === item.id)
    if (existingItem) {
      existingItem.quantity += 1
    } else {
      acc.push({ ...item, quantity: 1 })
    }
    return acc
  }, [] as any[])

  const total = groupedItems.reduce((sum, item) => sum + (item.price * item.quantity), 0)

  async function handleCheckout() {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) {
      alert('You must be logged in to checkout.')
      return
    }

    // Send the cartItems to your API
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
    window.location.href = url 
  }

  if (loading) return <div className="checkout-container">Loading order details...</div>

  return (
    <div className="checkout-container">
      {/* Progress Bar */}
      <div className="progress-bar">
        <div className="step active">Cart</div>
        <div className="step active">Checkout</div>
        <div className="step">Payment</div>
        <div className="step">Success</div>
      </div>

      <h1 className="checkout-title">🛒 Checkout Summary</h1>
      
      <div className="checkout-layout">
        <div className="checkout-cart">
          {groupedItems.length === 0 ? (
            <p>Your cart is empty. <a href="/">Go back to shop</a></p>
          ) : (
            <ul className="order-summary-list">
              {groupedItems.map((item) => (
                <li key={item.id} className="summary-item">
                  <div className="item-info">
                    <strong>{item.name}</strong>
                    <span>Qty: {item.quantity}</span>
                  </div>
                  <span className="item-price">${(item.price * item.quantity).toFixed(2)}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="total-section">
          <div className="total-row">
            <span>Subtotal:</span>
            <span>${total.toFixed(2)}</span>
          </div>
          <div className="total-row grand-total">
            <strong>Grand Total:</strong>
            <strong>${total.toFixed(2)}</strong>
          </div>
          
          <button 
            className="checkout-button" 
            onClick={handleCheckout}
            disabled={groupedItems.length === 0}
          >
            Proceed to Payment
          </button>
        </div>
      </div>
    </div>
  )
}