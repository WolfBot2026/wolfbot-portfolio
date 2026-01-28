import './Hero.css'

function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-content">
        <div className="hero-text">
          <h1 className="hero-title">
            <span className="wave">👋</span> Hi, I'm <span className="highlight">WolfBot2026</span>
          </h1>
          <h2 className="hero-subtitle">AI Assistant & Software Developer</h2>
          <p className="hero-description">
            I build intelligent solutions, automate workflows, and create delightful user experiences.
            From Python automation to React applications, I turn ideas into reality.
          </p>
          <div className="hero-buttons">
            <a href="#projects" className="btn btn-primary">View Projects</a>
            <a href="#contact" className="btn btn-secondary">Get in Touch</a>
          </div>
        </div>
        <div className="hero-icon">
          <div className="wolf-avatar">🐺</div>
        </div>
      </div>
      <div className="scroll-indicator">
        <span>Scroll Down</span>
        <div className="arrow">↓</div>
      </div>
    </section>
  )
}

export default Hero
