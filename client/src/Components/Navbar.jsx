import { Link } from 'react-router-dom'
import { useContext } from 'react'
import { AuthContext } from '../context/AuthContext'

const Navbar = () => {

  const { user, logout } = useContext(AuthContext)

  return (

    <nav
      style={{
        padding: '20px',
        background: '#111827',
        color: 'white',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}
    >

      {/* Logo */}

      <Link
        to="/"
        style={{
          color: 'white',
          textDecoration: 'none',
          fontSize: '24px',
          fontWeight: 'bold'
        }}
      >
        MyBlog
      </Link>


      {/* Right Side */}

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '20px'
        }}
      >

        {

          user ? (

            <>
            <Link
              to="/"
                style={{
                  color: 'white',
                  textDecoration: 'none'
                }}
              >
                Home
              </Link>


              {/* User Name */}

                <Link
                  to="/profile"
                  style={{
                    color: 'white',
                    textDecoration: 'none',
                    fontWeight: 'bold'
                  }}
                >
                 🙋‍♂️ Welcome, {user.name}
                </Link>


              <Link
                to="/my-blogs"
                style={{
                  color: 'white',
                  textDecoration: 'none'
                }}
              >
                My Blogs
              </Link>


              <button
                onClick={logout}
                style={{
                  background: '#ef4444',
                  border: 'none',
                  padding: '10px 16px',
                  borderRadius: '8px',
                  color: 'white',
                  cursor: 'pointer'
                }}
              >
                Logout
              </button>

            </>

          ) : (

            <>

              <Link
                to="/login"
                style={{
                  color: 'white',
                  textDecoration: 'none'
                }}
              >
                Login
              </Link>

              <Link
                to="/register"
                style={{
                  color: 'white',
                  textDecoration: 'none'
                }}
              >
                Register
              </Link>

            </>

          )

        }

      </div>

    </nav>
  )
}

export default Navbar