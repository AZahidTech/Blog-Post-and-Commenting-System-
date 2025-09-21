import { Link } from 'react-router-dom'
import './PostCard.css'

const PostCard = ({ post }) => {
  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  const getInitial = (title) => {
    return title.charAt(0).toUpperCase()
  }

  return (
    <article className="post-card">
      <div className="post-card-image">
        {getInitial(post.title)}
      </div>
      <div className="post-card-content">
        <h3>{post.title}</h3>
        <div className="post-card-meta">
          <span>By {post.author}</span>
          <span>•</span>
          <span>{formatDate(post.date)}</span>
        </div>
        <p className="post-card-excerpt">{post.excerpt}</p>
        <Link to={`/blog/${post.id}`} className="read-more-btn">
          Read More
        </Link>
      </div>
    </article>
  )
}

export default PostCard
