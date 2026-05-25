import { useState } from 'react'
import axios from 'axios'
import { useNavigate, Link } from 'react-router-dom'
import toast from 'react-hot-toast'

const Register = () => {

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: ''
  })

  const [image, setImage] = useState(null)
  const [preview, setPreview] = useState('')
  const [loading, setLoading] = useState(false)

  const navigate = useNavigate()

  // Handle input change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  // Handle image change
  const handleImageChange = (e) => {
    const file = e.target.files[0]

    if (file) {
      setImage(file)
      setPreview(URL.createObjectURL(file))
    }
  }

  // Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault()

    setLoading(true)

    // Create FormData
    const data = new FormData()

    data.append('name', formData.name)
    data.append('email', formData.email)
    data.append('password', formData.password)

    // Append image if selected
    if (image) {
      data.append('image', image)
    }

    try {

      await axios.post(
        'http://localhost:5000/api/auth/register',
        data,
        {
          headers: {
            'Content-Type': 'multipart/form-data'
          }
        }
      )

      toast.success('Registration Successful! Please Login')

      navigate('/login')

    } catch (err) {

      toast.error(
        err.response?.data?.message || 'Registration failed'
      )

    } finally {
      setLoading(false)
    }
  }

  return (

    <div
      className="container"
      style={{
        maxWidth: '450px',
        margin: '40px auto',
        padding: '40px 20px'
      }}
    >

      <h2
        style={{
          textAlign: 'center',
          marginBottom: '30px',
          fontSize: '2rem'
        }}
      >
        Create Account
      </h2>

      <form
        onSubmit={handleSubmit}
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '20px'
        }}
      >

        {/* Profile Image Upload */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '10px'
          }}
        >

          <div
            style={{
              width: '100px',
              height: '100px',
              borderRadius: '50%',
              border: '2px dashed #ddd',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              overflow: 'hidden',
              background: '#f8fafc'
            }}
          >

            {preview ? (
              <img
                src={preview}
                alt="Preview"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover'
                }}
              />
            ) : (
              <span
                style={{
                  fontSize: '12px',
                  color: '#888',
                  textAlign: 'center',
                  padding: '5px'
                }}
              >
                No Image
              </span>
            )}

          </div>

          <label
            style={{
              padding: '6px 12px',
              background: '#f1f5f9',
              border: '1px solid #cbd5e1',
              borderRadius: '6px',
              cursor: 'pointer',
              fontSize: '14px',
              fontWeight: '500'
            }}
          >

            Choose Profile Picture

            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              style={{ display: 'none' }}
            />

          </label>

        </div>

        {/* Name */}
        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={formData.name}
          onChange={handleChange}
          required
          style={{
            padding: '14px',
            borderRadius: '8px',
            border: '1px solid #ddd',
            fontSize: '1rem'
          }}
        />

        {/* Email */}
        <input
          type="email"
          name="email"
          placeholder="Email Address"
          value={formData.email}
          onChange={handleChange}
          required
          style={{
            padding: '14px',
            borderRadius: '8px',
            border: '1px solid #ddd',
            fontSize: '1rem'
          }}
        />

        {/* Password */}
        <input
          type="password"
          name="password"
          placeholder="Password (min 6 characters)"
          value={formData.password}
          onChange={handleChange}
          required
          style={{
            padding: '14px',
            borderRadius: '8px',
            border: '1px solid #ddd',
            fontSize: '1rem'
          }}
        />

        {/* Submit Button */}
        <button
          type="submit"
          className="btn btn-primary"
          disabled={loading}
          style={{
            padding: '14px',
            fontSize: '1.1rem'
          }}
        >
          {loading ? 'Creating Account...' : 'Register'}
        </button>

      </form>

      <p
        style={{
          textAlign: 'center',
          marginTop: '25px'
        }}
      >
        Already have an account?{' '}
        <Link
          to="/login"
          style={{
            color: '#4f46e5'
          }}
        >
          Login here
        </Link>
      </p>

    </div>
  )
}

export default Register