'use client'
import { useState } from 'react'
import { supabase } from '../../supabaseClient'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  async function handleLogin() {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) alert(error.message)
    else alert(`Welcome ${data.user.email}`)
  }

  async function handleSignup() {
  const { data, error } = await supabase.auth.signUp({ email, password })
  if (error) {
    alert(error.message)
  } else {
    alert(`Account created for ${data.user?.email}`)
  }
  }


  return (
    <div style={{ padding: '20px' }}>
      <h1>Login / Signup</h1>
      <input placeholder="Email" onChange={e => setEmail(e.target.value)} />
      <input type="password" placeholder="Password" onChange={e => setPassword(e.target.value)} />
      <button onClick={handleLogin}>Login</button>
      <button onClick={handleSignup}>Signup</button>
    </div>
  )
}
