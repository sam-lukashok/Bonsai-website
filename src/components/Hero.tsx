import React from 'react'

const Hero: React.FC = () => {
  return (
    <section className="hero">
      <div className="hero-container">
        <div className="hero-content">
          <div className="hero-badge">
            <span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="badge-icon">
                <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" strokeWidth="2" fill="none"/>
                <path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="2" fill="none"/>
                <path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="2" fill="none"/>
              </svg>
              AI Cost Optimization
            </span>
          </div>
          <h1 className="hero-title">
            Optimize Your AI Costs
            <span className="highlight"> Without the Headache</span>
          </h1>
          <p className="hero-subtitle">
            Small to medium companies save 30-60% on AI costs with our expert optimization program. 
            We handle the complexity so you can focus on growth.
          </p>
          <div className="hero-stats">
            <div className="stat">
              <span className="stat-number">30-60%</span>
              <span className="stat-label">Average Cost Savings</span>
            </div>
            <div className="stat">
              <span className="stat-number">2-4 weeks</span>
              <span className="stat-label">Implementation Time</span>
            </div>
            <div className="stat">
              <span className="stat-number">100+</span>
              <span className="stat-label">Companies Optimized</span>
            </div>
          </div>
          <div className="hero-cta">
            <button className="btn-primary btn-large">Start Your Free Assessment</button>
            <button className="btn-secondary btn-large">See How It Works</button>
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-image">
            <img 
              src="/src/assets/Bonsai tree 1.webp" 
              alt="Beautiful balanced bonsai tree representing growth and optimization"
              className="bonsai-image"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero 