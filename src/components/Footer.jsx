import { Link } from 'react-router-dom'
import './Footer.css'

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>BlogSpace</h3>
            <p>Your platform for sharing ideas and connecting with readers.</p>
          </div>
          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/blog">Blog</Link></li>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Contact Info</h4>
            <p>Email: info@blogspace.com</p>
            <p>Phone: 03044884867</p>
            <p>Address: University Of Central Punjab, Lahore</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2024 BlogSpace. All rights reserved. Created by Group J.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
