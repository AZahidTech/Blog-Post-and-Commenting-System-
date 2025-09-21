// React API Service for Blog Posts and Comments
export class BlogAPI {
  constructor() {
    this.posts = [
      {
        id: 1,
        title: "Getting Started with Modern Web Development",
        author: "Ahmad Zahid",
        date: "2024-01-15",
        excerpt: "Learn the fundamentals of modern web development including HTML5, CSS3, and JavaScript ES6+. This comprehensive guide will help you build responsive and interactive websites.",
        content: `
          <h2>Introduction to Web Development</h2>
          <p>Web development has evolved tremendously over the past decade. Today's developers need to master a wide range of technologies to create engaging, responsive, and performant websites.</p>
          
          <h3>Core Technologies</h3>
          <p>The foundation of web development consists of three main technologies:</p>
          <ul>
            <li><strong>HTML5:</strong> The markup language that structures content</li>
            <li><strong>CSS3:</strong> The styling language that makes websites beautiful</li>
            <li><strong>JavaScript:</strong> The programming language that adds interactivity</li>
          </ul>
          
          <h3>Modern Development Practices</h3>
          <p>Contemporary web development emphasizes responsive design, accessibility, and performance optimization. Developers should focus on:</p>
          <ul>
            <li>Mobile-first design approach</li>
            <li>Semantic HTML structure</li>
            <li>CSS Grid and Flexbox layouts</li>
            <li>Modern JavaScript features (ES6+)</li>
            <li>Progressive Web App (PWA) principles</li>
          </ul>
          
          <p>By mastering these fundamentals, you'll be well-equipped to tackle any web development project and stay current with industry trends.</p>
        `
      },
      {
        id: 2,
        title: "Understanding JavaScript Closures and Scope",
        author: "Abdullah Cheema",
        date: "2024-01-12",
        excerpt: "Dive deep into JavaScript closures, lexical scoping, and how they work together to create powerful programming patterns. Perfect for intermediate developers looking to strengthen their JS fundamentals.",
        content: `
          <h2>What are Closures?</h2>
          <p>A closure is a feature in JavaScript where an inner function has access to the outer function's variables, even after the outer function has returned. This creates a "closed over" environment that preserves the lexical scope.</p>
          
          <h3>Lexical Scoping</h3>
          <p>JavaScript uses lexical scoping, which means that the scope of a variable is determined by where it's declared in the code. Inner functions have access to variables in their outer scope.</p>
          
          <h3>Practical Examples</h3>
          <p>Here are some common use cases for closures:</p>
          <ul>
            <li><strong>Data Privacy:</strong> Creating private variables in JavaScript</li>
            <li><strong>Function Factories:</strong> Creating specialized functions</li>
            <li><strong>Event Handlers:</strong> Maintaining state in event callbacks</li>
            <li><strong>Module Pattern:</strong> Creating encapsulated modules</li>
          </ul>
          
          <p>Understanding closures is crucial for writing efficient and maintainable JavaScript code. They enable powerful patterns like currying, memoization, and module systems.</p>
        `
      },
      {
        id: 3,
        title: "CSS Grid vs Flexbox: When to Use Which",
        author: "Ammar Shabbir",
        date: "2024-01-10",
        excerpt: "Compare CSS Grid and Flexbox layouts to understand when each is most appropriate. Learn the strengths and limitations of both systems with practical examples.",
        content: `
          <h2>Layout Systems Overview</h2>
          <p>CSS Grid and Flexbox are both powerful layout systems, but they serve different purposes. Understanding when to use each is key to creating efficient layouts.</p>
          
          <h3>CSS Grid</h3>
          <p>CSS Grid is a two-dimensional layout system that allows you to create complex layouts with rows and columns. It's perfect for:</p>
          <ul>
            <li>Overall page layouts</li>
            <li>Complex two-dimensional designs</li>
            <li>Grid-based designs (galleries, dashboards)</li>
            <li>Overlapping elements</li>
          </ul>
          
          <h3>Flexbox</h3>
          <p>Flexbox is a one-dimensional layout system designed for distributing space along a single axis. It excels at:</p>
          <ul>
            <li>Component-level layouts</li>
            <li>Aligning items within containers</li>
            <li>Distributing space evenly</li>
            <li>Handling dynamic content sizes</li>
          </ul>
          
          <h3>Best Practices</h3>
          <p>Use Grid for overall layout structure and Flexbox for component-level alignment. Often, the best layouts combine both systems strategically.</p>
        `
      },
      {
        id: 4,
        title: "Building Responsive Websites with Mobile-First Design",
        author: "Muhammad Yahya",
        date: "2024-01-08",
        excerpt: "Learn the mobile-first approach to responsive web design. Discover how to create websites that work perfectly on all devices, from smartphones to large desktop screens.",
        content: `
          <h2>Mobile-First Philosophy</h2>
          <p>Mobile-first design starts with the smallest screen size and progressively enhances for larger devices. This approach ensures optimal performance and user experience across all devices.</p>
          
          <h3>Why Mobile-First?</h3>
          <ul>
            <li><strong>Performance:</strong> Faster loading on mobile devices</li>
            <li><strong>User Experience:</strong> Prioritizes the most constrained environment</li>
            <li><strong>Future-Proof:</strong> Adapts to new device sizes naturally</li>
            <li><strong>SEO Benefits:</strong> Google prioritizes mobile-friendly sites</li>
          </ul>
          
          <h3>Implementation Strategy</h3>
          <p>Start with mobile styles as your base, then use media queries to enhance for larger screens:</p>
          <ul>
            <li>Design for touch interfaces first</li>
            <li>Use flexible grid systems</li>
            <li>Optimize images for different screen densities</li>
            <li>Test on real devices</li>
          </ul>
          
          <p>Remember: mobile-first doesn't mean mobile-only. It's about progressive enhancement that benefits all users.</p>
        `
      },
      {
        id: 5,
        title: "JavaScript ES6+ Features Every Developer Should Know",
        author: "Touqeer",
        date: "2024-01-05",
        excerpt: "Explore the most important ES6+ features that have transformed JavaScript development. From arrow functions to async/await, learn modern JavaScript syntax and patterns.",
        content: `
          <h2>Modern JavaScript Evolution</h2>
          <p>ES6 (ES2015) and subsequent versions introduced features that revolutionized JavaScript development. These features make code more readable, maintainable, and powerful.</p>
          
          <h3>Essential ES6+ Features</h3>
          <ul>
            <li><strong>Arrow Functions:</strong> Concise function syntax with lexical this</li>
            <li><strong>Template Literals:</strong> String interpolation with backticks</li>
            <li><strong>Destructuring:</strong> Extract values from objects and arrays</li>
            <li><strong>Spread/Rest Operators:</strong> Flexible parameter handling</li>
            <li><strong>Classes:</strong> Object-oriented programming in JavaScript</li>
            <li><strong>Modules:</strong> Import/export for better code organization</li>
            <li><strong>Async/Await:</strong> Cleaner asynchronous code</li>
          </ul>
          
          <h3>Best Practices</h3>
          <p>When using modern JavaScript features:</p>
          <ul>
            <li>Use arrow functions for callbacks and short functions</li>
            <li>Prefer const and let over var</li>
            <li>Use template literals for string concatenation</li>
            <li>Leverage destructuring for cleaner code</li>
            <li>Use async/await for better error handling</li>
          </ul>
          
          <p>These features have become the standard in modern JavaScript development and are essential for any serious developer.</p>
        `
      }
    ];
    
    this.comments = [
      {
        id: 1,
        postId: 1,
        author: "Sarah Johnson",
        text: "Great article! I've been looking for a comprehensive guide like this. The examples are very clear and helpful.",
        date: "2024-01-16T10:30:00Z"
      },
      {
        id: 2,
        postId: 1,
        author: "Mike Chen",
        text: "Thanks for sharing this. I especially found the section on responsive design very useful. Looking forward to more content!",
        date: "2024-01-16T14:45:00Z"
      },
      {
        id: 3,
        postId: 2,
        author: "Alex Rodriguez",
        text: "Closures were always confusing to me, but this explanation really cleared things up. The practical examples are spot on.",
        date: "2024-01-13T09:15:00Z"
      },
      {
        id: 4,
        postId: 3,
        author: "Emma Wilson",
        text: "Perfect timing! I was just trying to decide between Grid and Flexbox for my current project. This comparison is exactly what I needed.",
        date: "2024-01-11T16:20:00Z"
      }
    ];
  }

  // Simulate API delay
  async delay(ms = 300) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  // GET /posts - Fetch all blog posts
  async getPosts() {
    await this.delay();
    return {
      success: true,
      data: this.posts.map(post => ({
        id: post.id,
        title: post.title,
        author: post.author,
        date: post.date,
        excerpt: post.excerpt
      }))
    };
  }

  // GET /posts/:id - Fetch a single blog post
  async getPost(id) {
    await this.delay();
    const post = this.posts.find(p => p.id === parseInt(id));
    
    if (!post) {
      return {
        success: false,
        error: 'Post not found'
      };
    }

    return {
      success: true,
      data: post
    };
  }

  // GET /posts/:id/comments - Fetch comments for a blog post
  async getComments(postId) {
    await this.delay();
    const postComments = this.comments.filter(c => c.postId === parseInt(postId));
    
    return {
      success: true,
      data: postComments.sort((a, b) => new Date(b.date) - new Date(a.date))
    };
  }

  // POST /posts/:id/comments - Add a new comment to a blog post
  async addComment(postId, commentData) {
    await this.delay();
    
    const newComment = {
      id: Date.now(),
      postId: parseInt(postId),
      author: commentData.author,
      text: commentData.text,
      date: new Date().toISOString()
    };

    this.comments.push(newComment);

    return {
      success: true,
      data: newComment
    };
  }
}
