import { useState, useEffect } from 'react'
import axios from 'axios'
import { useNavigate, useParams } from 'react-router-dom'
import toast from 'react-hot-toast'

const EditBlog = () => {

  const { id } = useParams()

  const navigate = useNavigate()

  const [loading, setLoading] = useState(false)

  const [preview, setPreview] = useState('')

  const [formData, setFormData] = useState({
    title: '',
    content: '',
    category: 'Technology',
    image: null,
    oldImage: ''
  })


  // ==============================
  // Fetch Existing Blog
  // ==============================

  useEffect(() => {

    fetchBlog()

  }, [])


  const fetchBlog = async () => {

    try {

      const res = await axios.get(
        `http://localhost:5000/api/blogs/${id}`
      )

      setFormData({
        title: res.data.title,
        content: res.data.content,
        category: res.data.category,
        image: null,
        oldImage: res.data.image
      })

      setPreview(res.data.image)

    } catch (err) {

      toast.error('Failed to load blog')

    }
  }


  // ==============================
  // Handle Input Change
  // ==============================

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })

  }


  // ==============================
  // Handle File Change
  // ==============================

  const handleFileChange = (e) => {

    const file = e.target.files[0]

    if (file) {

      setFormData({
        ...formData,
        image: file
      })

      setPreview(URL.createObjectURL(file))

    }
  }


  // ==============================
  // Submit Update
  // ==============================

  const handleSubmit = async (e) => {

    e.preventDefault()

    setLoading(true)

    try {

      const token = localStorage.getItem('token')

      // FormData
      const updatedData = new FormData()

      updatedData.append('title', formData.title)

      updatedData.append('content', formData.content)

      updatedData.append('category', formData.category)

      updatedData.append('oldImage', formData.oldImage)

      if (formData.image) {
        updatedData.append('image', formData.image)
      }

      await axios.put(

        `http://localhost:5000/api/blogs/${id}`,

        updatedData,

        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'multipart/form-data'
          }
        }

      )

      toast.success(
        'Blog Updated Successfully'
      )

      navigate('/my-blogs')

    } catch (err) {

      toast.error(
        err.response?.data?.message ||
        'Failed to update blog'
      )

    } finally {

      setLoading(false)

    }
  }


  // ==============================
  // UI
  // ==============================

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
          marginBottom: '40px'
        }}
      >
        Update Blog
      </h2>


      <form
        onSubmit={handleSubmit}
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '25px'
        }}
      >

        {/* Title */}

        <input
          type="text"
          name="title"
          value={formData.title}
          onChange={handleChange}
          placeholder="Blog Title"
          required
          style={{
            padding: '16px',
            borderRadius: '10px',
            border: '1px solid #ddd'
          }}
        />


        {/* Image Upload */}

        <div>

          <label
            style={{
              display: 'block',
              marginBottom: '10px',
              fontWeight: '600'
            }}
          >
            Upload Image
          </label>

          <input
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            style={{
              padding: '12px'
            }}
          />

        </div>


        {/* Preview */}

        {preview && (

          <img
            src={preview}
            alt="Preview"
            style={{
              width: '100%',
              height: '500px',
              objectFit: 'cover',
              borderRadius: '12px'
            }}
          />

        )}


        {/* Category */}

        <select
          name="category"
          value={formData.category}
          onChange={handleChange}
          style={{
            padding: '16px',
            borderRadius: '10px',
            border: '1px solid #ddd'
          }}
        >

          <option value="Technology">
            Technology
          </option>

          <option value="Travel">
            Travel
          </option>

          <option value="Food">
            Food
          </option>

          <option value="Lifestyle">
            Lifestyle
          </option>

          <option value="Education">
            Education
          </option>

          <option value="Health">
            Health
          </option>

        </select>


        {/* Content */}

        <textarea
          name="content"
          value={formData.content}
          onChange={handleChange}
          rows="15"
          required
          style={{
            padding: '16px',
            borderRadius: '10px',
            border: '1px solid #ddd',
            resize: 'vertical'
          }}
        />


        {/* Button */}

        <button
          type="submit"
          className="btn btn-primary"
          disabled={loading}
          style={{
            padding: '16px'
          }}
        >

          {
            loading
              ? 'Updating...'
              : 'Update Blog'
          }

        </button>

      </form>

    </div>
  )
}

export default EditBlog