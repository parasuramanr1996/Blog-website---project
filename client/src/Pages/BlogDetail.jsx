import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import axios from 'axios'
import toast from 'react-hot-toast'

const BlogDetail = () => {

  const { id } = useParams()
  const [blog, setBlog] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    if (id) {
      fetchBlog()
    }
  }, [id])

  // Fetch single blog
  const fetchBlog = async () => {
    try {
      setLoading(true)
      setError(null)
      const res = await axios.get(
        `http://localhost:5000/api/blogs/${id}`
      )
      setBlog(res.data)
    } catch (err) {
      console.error(
        'Blog Detail Error:',
        err.response?.data || err.message
      )
      setError(
        err.response?.data?.message || 'Blog not found'
      )
      toast.error('Blog not found or deleted')
    } finally {
      setLoading(false)
    }
  }

  // Loading State
  if (loading) {
    return (
      <div
        className="container"
        style={{
          textAlign: 'center',
          marginTop: '100px'
        }}
      >
        <h2>Loading blog...</h2>
      </div>
    )
  }

  // Error State
  if (error || !blog) {
    return (
      <div
        className="container"
        style={{
          textAlign: 'center',
          marginTop: '100px'
        }}
      >
        <h2>Blog Not Found</h2>
        <p>
          The blog you're looking for doesn't exist
          or has been deleted.
        </p>
        <button
          onClick={() => navigate('/')}
          className="btn btn-primary"
          style={{
            marginTop: '20px'
          }}
        >
          Go Back to Home
        </button>
      </div>
    )
  }

  return (
    <div
      className="container"
      style={{
        maxWidth: '900px',
        margin: '40px auto',
        padding: '20px'
      }}
    >

      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        style={{
          marginBottom: '20px',
          padding: '10px 18px',
          background: '#f1f5f9',
          border: 'none',
          borderRadius: '8px',
          cursor: 'pointer'
        }}
      >
        ← Back
      </button>

      {/* Blog Card */}
      <div
        style={{
          background: 'white',
          padding: '40px',
          borderRadius: '16px',
          boxShadow: '0 4px 20px rgba(0,0,0,0.08)'
        }}
      >

        {/* Category */}
        <div
          style={{
            background:
              'linear-gradient(135deg, #4f46e5, #7c3aed)',
            color: 'white',
            padding: '12px 20px',
            borderRadius: '8px',
            display: 'inline-block',
            marginBottom: '25px',
            fontWeight: 'bold'
          }}
        >
          {blog.category || 'General'}
        </div>

        {/* Title */}
        <h1
          style={{
            fontSize: '2.5rem',
            marginBottom: '25px',
            lineHeight: '1.3'
          }}
        >
          {blog.title}
        </h1>

        {/* Blog Image */}
        <img
          src={
            blog.image ||
            'https://via.placeholder.com/900x450?text=No+Image'
          }
          alt={blog.title}
          style={{
            width: '100%',
            maxHeight: '450px',
            objectFit: 'cover',
            borderRadius: '14px',
            marginBottom: '30px'
          }}
        />

        {/* Author Details & Date Wrapper */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            marginBottom: '40px',
            background: '#f8fafc', 
            padding: '12px 16px',
            borderRadius: '12px',
            width: 'fit-content'
          }}
        >
          {/* User image */}
          <img
            src={
              blog.authorImage && blog.authorImage !== 'null'
                ? blog.authorImage
                : '/default-profile.png'
            }
            alt="author"
            onError={(e) => {
              e.target.src = '/default-profile.png'
            }}
            style={{
              width: '42px',
              height: '45px',
              borderRadius: '50%',
              objectFit: 'cover',
              border: '2px solid #e2e8f0'
            }}
          />

          {/* User name and date */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
            <span
              style={{
                fontSize: '15px',
                fontWeight: '600',
                color: '#1e293b'
              }}
            >
              {blog.authorName || 'Anonymous'}
            </span>
            
            <span
              style={{
                color: '#64748b',
                fontSize: '13px'
              }}
            >
              Posted on:{' '}
              {new Date(blog.createdAt || Date.now()).toLocaleDateString(
                'en-IN',
                {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                }
              )}
            </span>
          </div>
        </div>

        {/* Content */}
        <div
          style={{
            fontSize: '1.18rem',
            lineHeight: '1.9',
            whiteSpace: 'pre-wrap',
            color: '#333'
          }}
        >
          {blog.content}
        </div>

      </div>  

    </div>
  )
}

export default BlogDetail