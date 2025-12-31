'use client'
import { useCart } from '../context/CartContext'

export default function Cart() {
  // Use removeFromCart instead of setCartItems
  const { cartItems, removeFromCart, loading } = useCart()

  // Logic to group items for display
  const groupedItems = cartItems.reduce((acc, item) => {
    const existingItem = acc.find((i) => i.id === item.id)
    if (existingItem) {
      existingItem.quantity += 1
    } else {
      acc.push({ ...item, quantity: 1 })
    }
    return acc
  }, [] as (any)[])

  const total = groupedItems.reduce((sum, item) => sum + (item.price * item.quantity), 0)

  if (loading) return <div className="cart-container"><h1>Loading...</h1></div>

  return (
    <div className="cart-container">
      <h1 className="cart-title">🛒 Your Cart</h1>
      {groupedItems.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <table className="cart-table">
          <thead>
            <tr>
              <th>Product</th>
              <th>Qty</th>
              <th>Price</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {groupedItems.map((item) => (
              <tr key={item.id}>
                <td>{item.name}</td>
                <td>{item.quantity}</td>
                <td>${(item.price * item.quantity).toFixed(2)}</td>
                <td>
                  {/* Now calling the function from Context */}
                  <button onClick={() => removeFromCart(item.id)}>Delete All</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      <div className="cart-summary">
        <strong>Total: ${total.toFixed(2)}</strong>
      </div>
    </div>
  )
}