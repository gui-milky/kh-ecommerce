'use client'
import { useEffect, useState } from 'react'
import { supabase } from '../../supabaseClient'

export default function AdminDashboard() {
  const [orders, setOrders] = useState<any[]>([])
  const [products, setProducts] = useState<any[]>([])
  const [newProduct, setNewProduct] = useState({ name: '', price: 0 })
  const [users, setUsers] = useState<any[]>([])

  useEffect(() => {
    async function fetchData() {
      const { data: ordersData } = await supabase
        .from('orders')
        .select('*')
        .order('created_at', { ascending: false })

      const { data: productsData } = await supabase
        .from('products')
        .select('*')
        .order('created_at', { ascending: false })

      // Fetch users (from Supabase auth.users table) 
      const { data: usersData, error } = await supabase 
      .from('profiles') // 👈 use your user profile table .select('*')  
      .select('*')
      
      setOrders(ordersData || [])
      setProducts(productsData || [])
      setUsers(usersData || [])
    }
    fetchData()
  }, [])

  async function addProduct() {
    if (!newProduct.name || newProduct.price <= 0) return
    const { data, error } = await supabase
      .from('products')
      .insert([newProduct])
      .select()

    if (!error && data) {
      setProducts([...products, ...data])
      setNewProduct({ name: '', price: 0 })
    }
  }

  async function deleteProduct(id: number) {
    await supabase.from('products').delete().eq('id', id)
    setProducts(products.filter(p => p.id !== id))
  }

  async function updateProduct(id: number, field: string, value: any) {
    await supabase.from('products').update({ [field]: value }).eq('id', id)
    setProducts(products.map(p => (p.id === id ? { ...p, [field]: value } : p)))
  }

  return (
    <div className="admin-container">
      <h1 className="admin-title">📊 Admin Dashboard</h1>

      {/* Orders Section */}
      <section className="admin-section">
        <h2>Orders</h2>
        {orders.length === 0 ? (
          <p>No orders yet.</p>
        ) : (
          <table className="admin-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>User</th>
                <th>Total</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {orders.map(order => (
                <tr key={order.id}>
                  <td>{order.id}</td>
                  <td>{order.user_id}</td>
                  <td>${order.total}</td>
                  <td>{new Date(order.created_at).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>

      {/* Products Section */}
      <section className="admin-section">
        <h2>Products</h2>

        {/* Add Product Form */}
        <div className="admin-form">
          <input
            type="text"
            placeholder="Product name"
            value={newProduct.name}
            onChange={e => setNewProduct({ ...newProduct, name: e.target.value })}
          />
          <input
            type="number"
            placeholder="Price"
            value={newProduct.price}
            onChange={e => setNewProduct({ ...newProduct, price: Number(e.target.value) })}
          />
          <button onClick={addProduct}>Add Product</button>
        </div>

        {/* Product List */}
        {products.length === 0 ? (
          <p>No products yet.</p>
        ) : (
          <table className="admin-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Price</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map(product => (
                <tr key={product.id}>
                  <td>{product.id}</td>
                  <td>
                    <input
                      type="text"
                      value={product.name}
                      onChange={e => updateProduct(product.id, 'name', e.target.value)}
                    />
                  </td>
                  <td>
                    <input
                      type="number"
                      value={product.price}
                      onChange={e => updateProduct(product.id, 'price', Number(e.target.value))}
                    />
                  </td>
                  <td>
                    <button onClick={() => deleteProduct(product.id)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </div>
  )
}
