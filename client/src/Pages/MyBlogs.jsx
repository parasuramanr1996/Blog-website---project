import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import BlogCard from '../components/BlogCard';
import { AuthContext } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';

const MyBlogs = () => {

  const [blogs, setBlogs] = useState([]);

  const [loading, setLoading] = useState(true);

  const { user } = useContext(AuthContext);


  // ==============================
  // Fetch User Blogs
  // ==============================

  useEffect(() => {

    if (user?.token) {

      fetchMyBlogs();

    } else {

      setLoading(false);

    }

  }, [user]);


  const fetchMyBlogs = async () => {

    try {

      const token = localStorage.getItem('token');

      if (!token) {

        setLoading(false);

        return;

      }

      const res = await axios.get(

        'http://localhost:5000/api/blogs/my-blogs',

        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }

      );

      setBlogs(res.data || []);

    } catch (err) {

      console.error(
        'MyBlogs Fetch Error:',
        err.response?.data || err.message
      );

      toast.error(
        'Failed to load your blogs'
      );

    } finally {

      setLoading(false);

    }
  };


  // ==============================
  // Delete Blog
  // ==============================

  const deleteBlog = async (id) => {

    const confirmDelete = window.confirm(
      'Are you sure you want to delete this blog?'
    );

    if (!confirmDelete) return;

    try {

      const token = localStorage.getItem('token');

      await axios.delete(

        `http://localhost:5000/api/blogs/${id}`,

        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }

      );

      toast.success(
        'Blog Deleted Successfully'
      );

      // Refresh blogs
      fetchMyBlogs();

    } catch (err) {

      toast.error(
        'Failed to delete blog'
      );

    }
  };


  // ==============================
  // Loading State
  // ==============================

  if (loading) {

    return (

      <h2
        style={{
          textAlign: 'center',
          marginTop: '100px'
        }}
      >
        Loading your blogs...
      </h2>

    );
  }


  // ==============================
  // UI
  // ==============================

  return (

    <div
      className="container"
      style={{
        padding: '40px 20px'
      }}
    >

      {/* Top Header */}

      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '40px',
          flexWrap: 'wrap',
          gap: '15px'
        }}
      >

        <h2>
          My Blogs ({blogs.length})
        </h2>

        <Link
          to="/create"
          className="btn btn-primary"
        >
          + New Blog
        </Link>

      </div>


      {/* Empty State */}

      {blogs.length === 0 ? (

        <div
          style={{
            textAlign: 'center',
            padding: '80px 20px',
            background: 'white',
            borderRadius: '12px',
            boxShadow:
              '0 4px 15px rgba(0,0,0,0.05)'
          }}
        >

          <h3>
            You haven't written any blogs yet
          </h3>

          <Link
            to="/create"
            className="btn btn-primary"
            style={{
              marginTop: '25px',
              padding: '14px 32px',
              display: 'inline-block'
            }}
          >
            Write Your First Blog
          </Link>

        </div>

      ) : (

        // Blog Grid

        <div
          style={{
            display: 'grid',
            gridTemplateColumns:
              'repeat(auto-fill, minmax(340px, 1fr))',
            gap: '25px'
          }}
        >

          {blogs.map((blog) => (

            <div
              key={blog.id}
              style={{
                position: 'relative'
              }}
            >

              {/* Blog Card */}

              <BlogCard
                blog={blog}
                showAuthor={false}
              />


              {/* Update Button */}

              <Link
                to={`/edit/${blog.id}`}
                style={{
                  position: 'absolute',
                  top: '20px',
                  right: '100px',
                  background: 'green',
                  color: 'white',
                  border: 'none',
                  padding: '8px 14px',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  fontSize: '14px',
                  textDecoration: 'none',
                  zIndex: 10,
                  fontWeight: '500'
                }}
              >
                Update
              </Link>


              {/* Delete Button */}

              <button
                onClick={() => deleteBlog(blog.id)}
                style={{
                  position: 'absolute',
                  top: '20px',
                  right: '20px',
                  background: '#ef4444',
                  color: 'white',
                  border: 'none',
                  padding: '8px 14px',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  fontSize: '14px',
                  zIndex: 10,
                  fontWeight: '500'
                }}
              >
                Delete
              </button>

            </div>

          ))}

        </div>

      )}

    </div>
  );
};

export default MyBlogs;