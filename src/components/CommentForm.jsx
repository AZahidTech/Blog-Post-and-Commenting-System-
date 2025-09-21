import { useState } from 'react'
import './CommentForm.css'

const CommentForm = ({ postId, blogAPI, onCommentAdded }) => {
  const [formData, setFormData] = useState({
    author: '',
    text: ''
  })
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const validateForm = () => {
    if (!formData.author.trim()) {
      setMessage({ type: 'error', text: 'Please enter your name' })
      return false
    }
    if (!formData.text.trim()) {
      setMessage({ type: 'error', text: 'Please enter a comment' })
      return false
    }
    if (formData.text.trim().length < 10) {
      setMessage({ type: 'error', text: 'Comment must be at least 10 characters long' })
      return false
    }
    return true
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!validateForm()) {
      return
    }

    setLoading(true)
    setMessage('')

    try {
      const response = await blogAPI.addComment(postId, formData)
      
      if (response.success) {
        setMessage({ type: 'success', text: 'Comment posted successfully!' })
        setFormData({ author: '', text: '' })
        onCommentAdded(response.data)
        
        // Clear success message after 3 seconds
        setTimeout(() => setMessage(''), 3000)
      } else {
        setMessage({ type: 'error', text: 'Failed to post comment. Please try again.' })
      }
    } catch (error) {
      console.error('Error posting comment:', error)
      setMessage({ type: 'error', text: 'Failed to post comment. Please try again.' })
    } finally {
      setLoading(false)
    }
  }

  const isFormValid = formData.author.trim().length > 0 && formData.text.trim().length >= 10

  return (
    <form className="comment-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="commentName">Your Name</label>
        <input
          type="text"
          id="commentName"
          name="author"
          value={formData.author}
          onChange={handleInputChange}
          required
          placeholder="Enter your name"
        />
      </div>
      <div className="form-group">
        <label htmlFor="commentText">Your Comment</label>
        <textarea
          id="commentText"
          name="text"
          value={formData.text}
          onChange={handleInputChange}
          required
          placeholder="Share your thoughts..."
          rows="4"
        />
      </div>
      
      {message && (
        <div className={`form-message ${message.type}`}>
          {message.text}
        </div>
      )}
      
      <button 
        type="submit" 
        className={`btn btn-primary ${!isFormValid ? 'disabled' : ''}`}
        disabled={loading || !isFormValid}
      >
        {loading ? 'Posting...' : 'Post Comment'}
      </button>
    </form>
  )
}

export default CommentForm
