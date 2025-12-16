'use client'
import { supabase } from '../supabaseClient'
import { useEffect, useState } from 'react'
import { useCart } from './context/CartContext'

type Product = {
  id: number
  name: string
  description: string
  price: number
  image_url: string
}


export default function Home() {
  const [products, setProducts] = useState<any[]>([])   // ✅ use any[] for now
  const { addToCart } = useCart()

  useEffect(() => {
    async function fetchProducts() {
      const { data, error } = await supabase.from('products').select('*')
      if (!error && data) setProducts(data)
    }
    fetchProducts()
  }, [])

  return (
    <main style={{ padding: '20px' }}>
      <h1>Products</h1>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px' }}>
        {products.map(p => (
          <div key={p.id} style={{ border: '1px solid #ccc', padding: '10px', width: '200px' }}>
            <img src={p.image_url} alt={p.name} style={{ width: '100%', height: 'auto' }} />
            <h3>{p.name}</h3>
            <p>{p.description}</p>
            <p>${p.price}</p>
            <button onClick={() => addToCart(p)}>Add to Cart</button>
          </div>
        ))}
      </div>
    </main>
  )
}
