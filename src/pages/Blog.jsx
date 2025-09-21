import { useState, useEffect } from 'react'
import PostCard from '../components/PostCard'
import LoadingSpinner from '../components/LoadingSpinner'
import './Blog.css'

const Blog = ({ blogAPI }) => {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        setLoading(true)
        const response = await blogAPI.getPosts()
        
        if (response.success) {
          setPosts(response.data)
        } else {
          setError('Failed to load blog posts')
        }
      } catch (err) {
        console.error('Error loading all posts:', err)
        setError('Failed to load blog posts')
      } finally {
        setLoading(false)
      }
    }

    fetchPosts()
  }, [blogAPI])

  if (loading) {
    return <LoadingSpinner />
  }

  if (error) {
    return (
      <div className="error-container">
        <div className="error">
          <h2>Error</h2>
          <p>{error}</p>
        </div>
      </div>
    )
  }

  return (
    <div>
      <section className="page-header">
        <div className="container">
          <h1>All Blog Posts</h1>
          <p>Explore our collection of articles and stories</p>
        </div>
      </section>

      <section className="blog-posts-section">
        <div className="container">
          <div className="posts-grid">
            {posts.length === 0 ? (
              <p className="no-posts">No blog posts available at the moment.</p>
            ) : (
              posts.map(post => (
                <PostCard key={post.id} post={post} />
              ))
            )}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Blog
