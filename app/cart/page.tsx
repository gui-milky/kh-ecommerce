'use client'
import { useCart } from '../context/CartContext'

export default function Cart() {
  // Destructure 'loading' along with 'cartItems'
  const { cartItems, loading } = useCart() 

  // If we are still loading data from localStorage, show a loading message first
  if (loading) {
    return (
      <div style={{ padding: '20px' }}>
        <h1>Your Cart</h1>
        <p>Loading cart items...</p>
      </div>
    )
  }

  // Once loading is complete, display the cart content
  return (
    <div style={{ padding: '20px' }}>
      <h1>Your Cart</h1>
      {cartItems.length === 0 ? (
        // This message is only shown when loading is false AND the cart is truly empty
        <p>No items in cart yet.</p>
      ) : (
        <ul>
          {cartItems.map((item, index) => (
            <li key={index}>{(item as any).name} - ${(item as any).price ?? 'N/A'}</li>
          ))}
        </ul>
      )}
    </div>
  )
}
