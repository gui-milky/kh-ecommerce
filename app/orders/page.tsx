'use client'
import { useEffect, useState } from 'react'
import { supabase } from '../../supabaseClient'

type Order = {
  id: number
  user_id: string
  items: any[]
  total: number
  created_at: string
}

export default function Orders() {
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)
  const [message, setMessage] = useState('')

  useEffect(() => {
    async function fetchOrders() {
      setLoading(true)
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) {
        setMessage('You must be logged in to view orders.')
        setLoading(false)
        return
      }

      const { data, error } = await supabase
        .from('orders')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })

      if (error) {
        setMessage(`Error: ${error.message}`)
      } else if (data) {
        setOrders(data as Order[])
      }
      setLoading(false)
    }

    fetchOrders()
  }, [])

  if (loading) return <p>Loading orders...</p>

  return (
    <div style={{ padding: '20px' }}>
      <h1>My Orders</h1>
      {message && <p>{message}</p>}
      {orders.length === 0 ? (
        <p>No orders found.</p>
      ) : (
        <ul>
          {orders.map(order => (
            <li key={order.id} style={{ marginBottom: '20px' }}>
              <strong>Order #{order.id}</strong> — {new Date(order.created_at).toLocaleString()}
              <br />
              Total: ${order.total}
              <ul>
                {order.items.map((item: any, index: number) => (
                  <li key={index}>{item.name} - ${item.price}</li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
