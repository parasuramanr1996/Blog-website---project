import { useContext, useState } from 'react'
import { AuthContext } from '../context/AuthContext'
import axios from 'axios'

const Profile = () => {

  const { user, setUser } = useContext(AuthContext)

  const [file, setFile] = useState(null)
  const [preview, setPreview] = useState(null)

  // Prevent crash if user is null
  if (!user) {
    return <h2>Please login again</h2>
  }

  // Handle file change
  const handleFileChange = (e) => {

    const selectedFile = e.target.files[0]

    if (!selectedFile) return

    setFile(selectedFile)
    setPreview(URL.createObjectURL(selectedFile))
  }

  // Upload image
  const handleUpload = async () => {

    if (!file) {
      return alert('Select image first')
    }

    const formData = new FormData()

    formData.append('image', file)

    try {

      const res = await axios.put(
        'http://localhost:5000/api/user/update-image',
        formData,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`,
            'Content-Type': 'multipart/form-data'
          }
        }
      )

      setUser(res.data.user)
      localStorage.setItem(
  'user',
  JSON.stringify({
    ...user,
    image: res.data.user.image
  })
)

      alert('Profile updated successfully')

    } catch (err) {

      console.log(err.response?.data || err.message)

      alert(
        err.response?.data?.message || 'Upload failed'
      )
    }
  }

  return (

    <div style={{ padding: '20px' }}>

      <h2>My Profile</h2>

      <p>
        <b>Name:</b> {user.name}
      </p>

      <p>
        <b>Email:</b> {user.email}
      </p>

      <img
       src={
            preview ||
            user.image ||
            '/default-profile.png'
          }
        alt="profile"
        width="150"
        height="180"
        style={{
          borderRadius: '50%',
          objectFit: 'cover'
        }}
      />

      <br />
      <br />

      <input
        type="file"
        accept="image/*"
        onChange={handleFileChange}
      />

      <br />
      <br />

      <button onClick={handleUpload}>
        Upload Image
      </button>

    </div>
  )
}

export default Profile