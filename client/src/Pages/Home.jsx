import { useState, useEffect } from 'react'
import axios from 'axios'
import BlogCard from '../components/BlogCard'
import { Link } from 'react-router-dom'

const Home = () => {
  const [blogs, setBlogs] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchBlogs()
  }, [])

  const fetchBlogs = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/blogs')
      setBlogs(res.data)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      {/* Hero Section */}
      <div className="hero">
        <div className="container">
          <h1>Welcome to MyBlog</h1>
          <p>Share your thoughts, stories and ideas with the world</p>
          <Link to="/create" className="btn btn-primary" style={{fontSize: '1.2rem', padding: '14px 32px'}}>
            Write Your Blog
          </Link>
        </div>
      </div>

      <div className="container" style={{ padding: '60px 20px' }}>
        <h2 style={{ textAlign: 'center', marginBottom: '40px', fontSize: '2.2rem' }}>
          Latest Blogs
        </h2>

        {loading ? (
          <p style={{ textAlign: 'center', fontSize: '1.2rem' }}>Loading blogs...</p>
        ) : (
          <div className="blogs-grid" style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))',
            gap: '25px'
          }}>
            {blogs.length > 0 ? (
              blogs.map(blog => <BlogCard key={blog.id} blog={blog} />)
            ) : (
              <p>No blogs yet. Be the first to write one!</p>
            )}
          </div>
        )}
      </div>
    </>
  )
}

export default Home