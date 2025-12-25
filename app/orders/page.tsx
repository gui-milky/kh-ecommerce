'use client'
import { useEffect, useState } from 'react'
import { supabase } from '../../supabaseClient'

export default function Orders() {
  const [orders, setOrders] = useState<any[]>([])

  useEffect(() => {
    async function fetchOrders() {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) return

      const { data } = await supabase
        .from('orders')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })

      setOrders(data || [])
    }
    fetchOrders()
  }, [])

  return (
    <div className="orders-container">
      <h1 className="orders-title">🛒 Your Orders</h1>
      {orders.length === 0 ? (
        <p>No orders yet.</p>
      ) : (
        <ul className="orders-list">
          {orders.map(order => (
            <li key={order.id} className="order-item">
              <strong>Order #{order.id}</strong> — Total: ${order.total}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
