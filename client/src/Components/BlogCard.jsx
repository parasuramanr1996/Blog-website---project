import { Link } from 'react-router-dom'

const BlogCard = ({ blog, showAuthor = true }) => {

  return (

    <div className="blog-card">

      <div
        className="blog-image"
        style={{
          position: 'relative',
          overflow: 'hidden'
        }}
      >

        <img
          src={
            blog.image ||
            'https://via.placeholder.com/400x220?text=No+Image'
          }
          alt={blog.title}
          style={{
            width: '100%',
            height: '250px',
            objectFit: 'cover'
          }}
        />

        <div
          className="category"
          style={{
            position: 'absolute',
            top: '12px',
            left: '12px',
            zIndex: '10',
            background: '#2563eb',
            color: 'white',
            padding: '6px 14px',
            borderRadius: '20px',
            fontSize: '13px',
            fontWeight: '600',
            display: 'inline-block',
            width: 'fit-content',
            maxWidth: 'max-content',
            boxShadow: '0 2px 10px rgba(0,0,0,0.2)'
          }}
        >
          {blog.category || 'Technology'}
        </div>

      </div>

      <div className="blog-content">

        <h3>{blog.title}</h3>

        <p>
          {blog.content?.substring(0, 80)}...
        </p>

          <div
            className="blog-meta"
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginTop: '20px'
            }}
          >

           <div>

    <span
      style={{
        display: 'block',
        marginBottom: '10px',
        color: '#666'
      }}
    >
      {
        new Date(
          blog.createdAt || Date.now()
        ).toLocaleDateString('en-IN')
      }
    </span>
      {
  showAuthor && (

    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '8px'
      }}
    >

      <img
        src={
          blog.authorImage &&
          blog.authorImage !== 'null'
            ? blog.authorImage
            : '/default-profile.png'
        }
        alt="author"
        onError={(e) => {
          e.target.src = '/default-profile.png'
        }}
        style={{
          width: '32px',
          height: '40px',
          borderRadius: '50%',
          objectFit: 'cover',
          border: '2px solid #eee'
        }}
      />

      <span
        style={{
          fontSize: '14px',
          fontWeight: '600',
          color: '#333'
        }}
      >
        {blog.authorName}
      </span>

    </div>

  )
}
    
  </div>

  <Link
    to={`/blog/${blog.id}`}
    className="btn btn-primary"
    style={{
      padding: '6px 16px',
      fontSize: '14px',
      position: 'relative',
      bottom:'-10px'
    }}
  >
    Read More
  </Link>

</div>

      </div>

    </div>
  )
}

export default BlogCard