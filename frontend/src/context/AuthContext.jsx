import { createContext, useContext, useState } from 'react'
import { apiLogin } from '../api/api'

const AuthContext = createContext()

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [token, setToken] = useState(null)
  const [erreur, setErreur] = useState('')

  const login = async (email, motDePasse) => {
    try {
      const data = await apiLogin(email, motDePasse)
      setUser(data.utilisateur)
      setToken(data.token)
      setErreur('')
      return data.utilisateur.role
    } catch (error) {
      setErreur(error.message)
      return null
    }
  }

  const logout = () => {
    setUser(null)
    setToken(null)
  }

  return (
    <AuthContext.Provider value={{ user, token, login, logout, erreur }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}