import { useContext } from 'react'
import type { ReactNode } from 'react'
import { Navigate } from 'react-router-dom'
import { AuthContext } from '../../context/AuthContext'

export default function ProtectedRoute({ children }: { children: ReactNode }) {
  const ctx = useContext(AuthContext)
  
  if (!ctx) return <Navigate to="/signin" />
  if (!ctx.user) return <Navigate to="/signin" />
  
  return children
}
