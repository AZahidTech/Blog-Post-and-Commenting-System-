import './About.css'

const About = () => {
  return (
    <div>
      <section className="page-header">
        <div className="container">
          <h1>About BlogSpace</h1>
          <p>Learn more about our mission and the team behind this platform</p>
        </div>
      </section>

      <section className="about-content">
        <div className="container">
          <div className="about-grid">
            <div className="about-text">
              <h2>Our Mission</h2>
              <p>BlogSpace was created as a comprehensive project by Group J to demonstrate modern web development skills. Our mission is to provide a platform where developers and tech enthusiasts can share knowledge, learn from each other, and build a strong community.</p>
              
              <h3>What We Do</h3>
              <p>We focus on creating high-quality content about web development, programming, and technology. Our blog covers topics ranging from beginner-friendly tutorials to advanced programming concepts, ensuring there's something valuable for developers at every level.</p>
              
              <h3>Our Values</h3>
              <ul>
                <li><strong>Learning:</strong> We believe in continuous learning and sharing knowledge</li>
                <li><strong>Community:</strong> Building a supportive environment for developers</li>
                <li><strong>Quality:</strong> Delivering well-researched and practical content</li>
                <li><strong>Innovation:</strong> Embracing new technologies and best practices</li>
              </ul>
            </div>
            
            <div className="team-section">
              <h2>Meet Our Team</h2>
              <div className="team-grid">
                <div className="team-member">
                  <div className="member-avatar">AZ</div>
                  <h4>Ahmad Zahid</h4>
                  <p className="member-role">Project Leader</p>
                  <p className="member-bio">Full-stack developer with expertise in modern web technologies and project management.</p>
                </div>
                
                <div className="team-member">
                  <div className="member-avatar">AC</div>
                  <h4>Abdullah Cheema</h4>
                  <p className="member-role">Frontend Developer</p>
                  <p className="member-bio">Specialized in JavaScript, React, and creating engaging user experiences.</p>
                </div>
                
                <div className="team-member">
                  <div className="member-avatar">AS</div>
                  <h4>Ammar Shabbir</h4>
                  <p className="member-role">UI/UX Designer</p>
                  <p className="member-bio">Focuses on creating beautiful, intuitive designs that enhance user interaction.</p>
                </div>
                
                <div className="team-member">
                  <div className="member-avatar">MY</div>
                  <h4>Muhammad Yahya</h4>
                  <p className="member-role">Backend Developer</p>
                  <p className="member-bio">Expert in server-side technologies and database management systems.</p>
                </div>
                
                <div className="team-member">
                  <div className="member-avatar">T</div>
                  <h4>Touqeer</h4>
                  <p className="member-role">Content Creator</p>
                  <p className="member-bio">Creates informative and engaging content for our developer community.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default About
