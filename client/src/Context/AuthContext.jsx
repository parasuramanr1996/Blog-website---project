import {
  createContext,
  useState,
  useEffect
} from 'react'

export const AuthContext = createContext()

export const AuthProvider = ({ children }) => {

  const [user, setUser] = useState(null)

  const [loading, setLoading] = useState(true)


  // ===================================
  // Load User From LocalStorage
  // ===================================

  useEffect(() => {

    const storedUser =
      localStorage.getItem('user')

    if (storedUser) {

      setUser(
        JSON.parse(storedUser)
      )

    }

    setLoading(false)

  }, [])


  // ===================================
  // Login Function
  // ===================================

  const login = (token, userData) => {

    const userInfo = {
      token,
      ...userData
    }

    // Save full user data
    localStorage.setItem(
      'user',
      JSON.stringify(userInfo)
    )

    // Save token separately
    localStorage.setItem(
      'token',
      token
    )

    setUser(userInfo)

  }


  // ===================================
  // Logout Function
  // ===================================

  const logout = () => {

    localStorage.removeItem('token')

    localStorage.removeItem('user')

    setUser(null)

  }


  // ===================================
  // Provider
  // ===================================

  return (

    <AuthContext.Provider
      value={{
        user,
        setUser,
        login,
        logout,
        loading
      }}
    >

      {children}

    </AuthContext.Provider>

  )

}
export default AuthProvider