import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import CommentForm from '../components/CommentForm'
import CommentList from '../components/CommentList'
import LoadingSpinner from '../components/LoadingSpinner'
import './BlogPost.css'

const BlogPost = ({ blogAPI }) => {
  const { id } = useParams()
  const [post, setPost] = useState(null)
  const [comments, setComments] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true)
        
        // Fetch post and comments in parallel
        const [postResponse, commentsResponse] = await Promise.all([
          blogAPI.getPost(id),
          blogAPI.getComments(id)
        ])
        
        if (postResponse.success) {
          setPost(postResponse.data)
        } else {
          setError('Blog post not found')
          return
        }
        
        if (commentsResponse.success) {
          setComments(commentsResponse.data)
        }
      } catch (err) {
        console.error('Error loading blog post:', err)
        setError('Failed to load blog post')
      } finally {
        setLoading(false)
      }
    }

    if (id) {
      fetchData()
    }
  }, [id, blogAPI])

  const handleCommentAdded = (newComment) => {
    setComments(prevComments => [newComment, ...prevComments])
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  if (loading) {
    return <LoadingSpinner />
  }

  if (error || !post) {
    return (
      <div className="error-container">
        <div className="error">
          <h2>Error</h2>
          <p>{error || 'Blog post not found'}</p>
          <Link to="/" className="btn btn-primary">Go Home</Link>
        </div>
      </div>
    )
  }

  return (
    <div className="blog-post-main">
      <div className="container">
        <div className="blog-post-container">
          <article className="blog-post">
            <div className="blog-post-header">
              <h1 className="blog-post-title">{post.title}</h1>
              <div className="blog-post-meta">
                <span>By {post.author}</span>
                <span>•</span>
                <span>{formatDate(post.date)}</span>
              </div>
            </div>
            <div 
              className="blog-post-content"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />
          </article>

          <section className="comments-section">
            <h3>Comments ({comments.length})</h3>
            
            <CommentForm 
              postId={id} 
              blogAPI={blogAPI} 
              onCommentAdded={handleCommentAdded}
            />

            <CommentList comments={comments} />
          </section>
        </div>
      </div>
    </div>
  )
}

export default BlogPost
