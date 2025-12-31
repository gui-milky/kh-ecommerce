'use client'
import { useEffect, useState } from 'react'
import { supabase } from '../../supabaseClient'
import { Line } from 'react-chartjs-2' 
import { 
  Chart as ChartJS, 
  CategoryScale, 
  LinearScale, 
  PointElement, 
  LineElement,
  BarElement, 
  Title, 
  Tooltip, 
  Legend, 
} from 'chart.js'
ChartJS.register( 
  CategoryScale, 
  LinearScale, 
  PointElement, 
  LineElement,
  BarElement, 
  Title, 
  Tooltip, 
  Legend 
)
import { Bar } from 'react-chartjs-2'


export default function AdminDashboard() {
  const [orders, setOrders] = useState<any[]>([])
  const [monthlyRevenue, setMonthlyRevenue] = useState<number[]>([]) 
  const [months, setMonths] = useState<string[]>([])
  const [products, setProducts] = useState<any[]>([])
  const [newProduct, setNewProduct] = useState({ name: '', price: 0 })
  const [users, setUsers] = useState<any[]>([])
  const [topProducts, setTopProducts] = useState<any[]>([])



  useEffect(() => { 
    async function fetchTopProducts() { 
      const { data } = await supabase 
      .from('orders') .select('items') 
      if (data) { 
        const productSales: Record<string, number> = {} 
        data.forEach(order => { 
          order.items.forEach((item: any) => { 
            productSales[item.name] = (productSales[item.name] || 0) + item.price }) }) 
      setTopProducts(Object.entries(productSales)) 
    } 
  } 
    fetchTopProducts() 
  }, []) 
  const productChartData = { 
    labels: topProducts.map(([name]) => name), 
    datasets: [ { 
    label: 'Top Products ($)', 
    data: topProducts.map(([_, total]) => total), 
    backgroundColor: '#1976d2', }, ], 
  }


  useEffect(() => {
    async function fetchOrders() { 
      const { data } = await supabase 
      .from('orders') 
      .select('*') 
      .order('created_at', { ascending: true }) 
      if (data) { setOrders(data) // Group by month 
      const revenueByMonth: Record<string, number> = {} 
      data.forEach(order => { 
        const month = new Date(order.created_at).toLocaleString('default', { month: 'short', year: 'numeric' }) 
        revenueByMonth[month] = (revenueByMonth[month] || 0) + order.total }) 
        setMonths(Object.keys(revenueByMonth)) 
        setMonthlyRevenue(Object.values(revenueByMonth)) } 
      }

    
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
      .from('profiles') // 👈 use your user profile table  
      .select('*')
      
      setOrders(ordersData || [])
      setProducts(productsData || [])
      setUsers(usersData || [])
    }
    fetchData()
  }, [])

  const chartData = { 
    labels: months, 
    datasets: [ { 
      label: 'Monthly Revenue ($)', 
      data: monthlyRevenue, 
      borderColor: '#1976d2', 
      backgroundColor: 'rgba(25, 118, 210, 0.2)', }, ], 
  }

  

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

  async function promoteToAdmin(userId: string) { 
    await supabase.from('profiles').update({ role: 'admin' }).eq('id', userId) 
    setUsers(users.map(u => (u.id === userId ? { ...u, role: 'admin' } : u))) 
  } 
  async function banUser(userId: string) { 
    await supabase.from('profiles').update({ banned: true }).eq('id', userId) 
    setUsers(users.map(u => (u.id === userId ? { ...u, banned: true } : u))) 
  }

  return (

    
    <div className="admin-container">
    <div className="summary-cards">
    <div className="card">Total Revenue: ${orders.reduce((sum, o) => sum + o.total, 0)}</div>
    <div className="card">Total Orders: {orders.length}</div>
    <div className="card">Total Users: {users.length}</div>
    </div>  

      <h1 className="admin-title">📊 Admin Dashboard</h1>
      {/* Users Section */}
      <section className="admin-section">
        <h2>Users</h2>
        {users.length === 0 ? (
          <p>No users found.</p>
        ) : (
          <table className="admin-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Email</th>
                <th>Role</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map(user => (
                <tr key={user.id}>
                  <td>{user.id}</td>
                  <td>{user.email}</td>
                  <td>{user.role || 'user'}</td>
                  <td>{user.banned ? 'Banned' : 'Active'}</td>
                  <td>
                    {user.role !== 'admin' && (
                      <button onClick={() => promoteToAdmin(user.id)}>Promote</button>
                    )}
                    {!user.banned && (
                      <button onClick={() => banUser(user.id)}>Ban</button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>

      <section className="admin-section"> 
        <h2>Top Products</h2> 
        {topProducts.length === 0 ? ( 
          <p>No product sales yet.</p> 
          ) : ( 
          <Bar data={productChartData} /> 
          )
        } 
      </section>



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

       {/* Sales Analytics */}
      <section className="admin-section">
        <h2>Sales Analytics</h2>
        {monthlyRevenue.length === 0 ? (
          <p>No sales data yet.</p>
        ) : (
          <Line data={chartData} />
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
