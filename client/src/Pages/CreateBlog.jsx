import { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'

const CreateBlog = () => {

  const [formData, setFormData] = useState({
    title: '',
    content: '',
    category: 'Technology',
    image: null
  })

  const [loading, setLoading] = useState(false)

  const navigate = useNavigate()

  // Handle text inputs
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  // Handle image file
  const handleImageChange = (e) => {
    setFormData({
      ...formData,
      image: e.target.files[0]
    })
  }

  // Submit blog
  const handleSubmit = async (e) => {

    e.preventDefault()

    setLoading(true)

    try {

      const token = localStorage.getItem('token')

      const blogData = new FormData()

      blogData.append('title', formData.title)
      blogData.append('content', formData.content)
      blogData.append('category', formData.category)
      blogData.append('image', formData.image)

      await axios.post(
        'http://localhost:5000/api/blogs',
        blogData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'multipart/form-data'
          }
        }
      )

      toast.success('Blog Posted Successfully!')

      navigate('/')

    } catch (err) {

      toast.error(
        err.response?.data?.message ||
        'Failed to post blog'
      )

    } finally {
      setLoading(false)
    }
  }

  return (

    <div
      className="container"
      style={{
        maxWidth: '800px',
        margin: '50px auto',
        padding: '30px'
      }}
    >

      <h2
        style={{
          textAlign: 'center',
          marginBottom: '40px',
          fontSize: '2.3rem'
        }}
      >
        Write New Blog
      </h2>

      <form
        onSubmit={handleSubmit}
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '25px'
        }}
      >

        {/* Blog Title */}
        <input
          type="text"
          name="title"
          placeholder="Blog Title"
          value={formData.title}
          onChange={handleChange}
          required
          style={{
            padding: '16px',
            fontSize: '1.2rem',
            borderRadius: '10px',
            border: '1px solid #ddd'
          }}
        />

        {/* Image Upload */}
        <input
          type="file"
          accept="image/*"
          onChange={handleImageChange}
          style={{
            padding: '16px',
            fontSize: '1rem',
            borderRadius: '10px',
            border: '1px solid #ddd',
            background: 'white'
          }}
        />

        {/* Category */}
        <select
          name="category"
          value={formData.category}
          onChange={handleChange}
          style={{
            padding: '16px',
            fontSize: '1rem',
            borderRadius: '10px',
            border: '1px solid #ddd'
          }}
        >
          <option value="Technology">Technology</option>
          <option value="Travel">Travel</option>
          <option value="Food">Food</option>
          <option value="Lifestyle">Lifestyle</option>
          <option value="Education">Education</option>
          <option value="Health">Health</option>
        </select>

        {/* Content */}
        <textarea
          name="content"
          placeholder="Write your blog content here..."
          value={formData.content}
          onChange={handleChange}
          required
          rows="15"
          style={{
            padding: '16px',
            fontSize: '1.1rem',
            borderRadius: '10px',
            border: '1px solid #ddd',
            resize: 'vertical'
          }}
        />

        {/* Submit Button */}
        <button
          type="submit"
          className="btn btn-primary"
          disabled={loading}
          style={{
            padding: '16px',
            fontSize: '1.2rem'
          }}
        >
          {loading ? 'Publishing...' : 'Publish Blog'}
        </button>

      </form>

    </div>
  )
}

export default CreateBlog