import React from 'react'

const HowItWorks: React.FC = () => {
  const steps = [
    {
      number: '01',
      title: 'Initial Assessment',
      description: 'We analyze your current AI usage across all programs and identify optimization opportunities.',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path d="M9 17V7H21V17H9Z" stroke="currentColor" strokeWidth="2" fill="none"/>
          <path d="M3 7V17" stroke="currentColor" strokeWidth="2"/>
          <path d="M9 12H21" stroke="currentColor" strokeWidth="2"/>
        </svg>
      )
    },
    {
      number: '02',
      title: 'Program Analysis',
      description: 'Deep dive into each AI program to understand inputs, outputs, and usage patterns.',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <circle cx="11" cy="11" r="8" stroke="currentColor" strokeWidth="2"/>
          <path d="M21 21L16.65 16.65" stroke="currentColor" strokeWidth="2"/>
        </svg>
      )
    },
    {
      number: '03',
      title: 'Optimization Strategy',
      description: 'Create tailored optimization strategies for each program based on your specific needs.',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path d="M13 2L3 14H12L11 22L21 10H12L13 2Z" stroke="currentColor" strokeWidth="2" fill="none"/>
        </svg>
      )
    },
    {
      number: '04',
      title: 'Implementation',
      description: 'Implement optimizations with minimal disruption to your existing workflows.',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" strokeWidth="2" fill="none"/>
          <path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="2" fill="none"/>
        </svg>
      )
    },
    {
      number: '05',
      title: 'Monitoring & Maintenance',
      description: 'Ongoing monitoring to ensure continued cost savings and performance optimization.',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path d="M12 2V6" stroke="currentColor" strokeWidth="2"/>
          <path d="M12 18V22" stroke="currentColor" strokeWidth="2"/>
          <path d="M4.93 4.93L7.76 7.76" stroke="currentColor" strokeWidth="2"/>
          <path d="M16.24 16.24L19.07 19.07" stroke="currentColor" strokeWidth="2"/>
          <path d="M2 12H6" stroke="currentColor" strokeWidth="2"/>
          <path d="M18 12H22" stroke="currentColor" strokeWidth="2"/>
          <path d="M4.93 19.07L7.76 16.24" stroke="currentColor" strokeWidth="2"/>
          <path d="M16.24 7.76L19.07 4.93" stroke="currentColor" strokeWidth="2"/>
        </svg>
      )
    }
  ]

  return (
    <section id="how-it-works" className="how-it-works">
      <div className="container">
        <div className="section-header">
          <h2>How Bonsai AI Works</h2>
          <p>Our proven 5-step process optimizes your AI costs without disrupting your business operations</p>
        </div>
        
        <div className="steps-container">
          {steps.map((step, index) => (
            <div key={index} className="step-card">
              <div className="step-number">{step.number}</div>
              <div className="step-icon">{step.icon}</div>
              <h3 className="step-title">{step.title}</h3>
              <p className="step-description">{step.description}</p>
            </div>
          ))}
        </div>

        <div className="process-highlight">
          <div className="highlight-content">
            <h3>Why Choose Bonsai AI?</h3>
            <div className="benefits-grid">
              <div className="benefit">
                <span className="benefit-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
                    <circle cx="12" cy="12" r="6" stroke="currentColor" strokeWidth="2"/>
                    <circle cx="12" cy="12" r="2" fill="currentColor"/>
                  </svg>
                </span>
                <h4>Tailored Approach</h4>
                <p>Every optimization strategy is customized to your specific AI programs and business needs.</p>
              </div>
              <div className="benefit">
                <span className="benefit-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d="M13 2L3 14H12L11 22L21 10H12L13 2Z" stroke="currentColor" strokeWidth="2" fill="none"/>
                  </svg>
                </span>
                <h4>Quick Implementation</h4>
                <p>See results in 2-4 weeks with our streamlined implementation process.</p>
              </div>
              <div className="benefit">
                <span className="benefit-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d="M12 1V23" stroke="currentColor" strokeWidth="2"/>
                    <path d="M17 5H9.5C8.57174 5 7.6815 5.36875 7.02513 6.02513C6.36875 6.6815 6 7.57174 6 8.5C6 9.42826 6.36875 10.3185 7.02513 10.9749C7.6815 11.6313 8.57174 12 9.5 12H14.5C15.4283 12 16.3185 12.3687 16.9749 13.0251C17.6313 13.6815 18 14.5717 18 15.5C18 16.4283 17.6313 17.3185 16.9749 17.9749C16.3185 18.6313 15.4283 19 14.5 19H6" stroke="currentColor" strokeWidth="2"/>
                  </svg>
                </span>
                <h4>Proven ROI</h4>
                <p>Average 30-60% cost savings with guaranteed results or your money back.</p>
              </div>
              <div className="benefit">
                <span className="benefit-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d="M12 22C12 22 20 18 20 12V5L12 2L4 5V12C4 18 12 22 12 22Z" stroke="currentColor" strokeWidth="2" fill="none"/>
                  </svg>
                </span>
                <h4>Zero Risk</h4>
                <p>No disruption to your existing AI programs or business operations.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HowItWorks 