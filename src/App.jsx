import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { useState, useEffect } from 'react'
import './App.css'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import Blog from './pages/Blog'
import BlogPost from './pages/BlogPost'
import About from './pages/About'
import Contact from './pages/Contact'
import { BlogAPI } from './services/api'

function App() {
  const [blogAPI] = useState(() => new BlogAPI())

  return (
    <Router>
      <div className="App">
        <Header />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home blogAPI={blogAPI} />} />
            <Route path="/blog" element={<Blog blogAPI={blogAPI} />} />
            <Route path="/blog/:id" element={<BlogPost blogAPI={blogAPI} />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  )
}

export default App