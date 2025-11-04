import React, { useState } from 'react'
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword } from 'firebase/auth'
import { initializeApp } from 'firebase/app'
import { useNavigate } from 'react-router-dom'

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID
}
const app = initializeApp(firebaseConfig)
const auth = getAuth(app)

export default function Auth() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const nav = useNavigate()

  const register = async () => {
    try {
      await createUserWithEmailAndPassword(auth, email, password)
      nav('/dashboard')
    } catch (err) { console.error(err) }
  }

  const login = async () => {
    try {
      await signInWithEmailAndPassword(auth, email, password)
      nav('/dashboard')
    } catch (err) { console.error(err) }
  }

  return (
    <div className="max-w-md mx-auto space-y-4">
      <input placeholder="Name" value={name} onChange={e => setName(e.target.value)} className="w-full p-2 border rounded" />
      <input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} className="w-full p-2 border rounded" />
      <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} className="w-full p-2 border rounded" />
      <div className="flex space-x-2">
        <button onClick={register} className="px-3 py-1 border rounded">Register</button>
        <button onClick={login} className="px-3 py-1 border rounded">Login</button>
      </div>
    </div>
  )
}
