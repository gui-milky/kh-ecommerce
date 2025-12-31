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
    if (error) alert(error.message)
    else alert(`Account created for ${data.user?.email}`)
  }
  

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1>Welcome Back</h1>
        
        <input 
          className="auth-input"
          placeholder="Email Address" 
          onChange={e => setEmail(e.target.value)} 
        />
        
        <input 
          className="auth-input"
          type="password" 
          placeholder="Password" 
          onChange={e => setPassword(e.target.value)} 
        />
        
        <button className="btn-login" onClick={handleLogin}>Login</button>
        
        <hr style={{ border: '0.5px solid #eee', margin: '10px 0' }} />
        
        <button className="btn-signup" onClick={handleSignup}>Create New Account</button>
      </div>
    </div>
  )
}
