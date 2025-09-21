import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import PostCard from '../components/PostCard'
import LoadingSpinner from '../components/LoadingSpinner'
import './Home.css'

const Home = ({ blogAPI }) => {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        setLoading(true)
        const response = await blogAPI.getPosts()
        
        if (response.success) {
          // Show only the first 6 posts on homepage
          setPosts(response.data.slice(0, 6))
        } else {
          setError('Failed to load blog posts')
        }
      } catch (err) {
        console.error('Error loading homepage posts:', err)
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
      <section className="hero-section">
        <div className="container">
          <h1>Welcome to BlogSpace</h1>
          <p>Discover amazing stories, share your thoughts, and engage with our community</p>
        </div>
      </section>

      <section className="blog-posts-section">
        <div className="container">
          <h2>Latest Blog Posts</h2>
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

export default Home
