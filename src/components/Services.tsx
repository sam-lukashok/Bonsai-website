import React from 'react'

const Services: React.FC = () => {
  const services = [
    {
      title: 'AI Program Audit',
      description: 'Comprehensive analysis of all your AI programs, usage patterns, and cost drivers.',
      features: [
        'Usage pattern analysis',
        'Cost breakdown by program',
        'Performance benchmarking',
        'Optimization opportunity identification'
      ],
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path d="M14 2H6C5.46957 2 4.96086 2.21071 4.58579 2.58579C4.21071 2.96086 4 3.46957 4 4V20C4 20.5304 4.21071 21.0391 4.58579 21.4142C4.96086 21.7893 5.46957 22 6 22H18C18.5304 22 19.0391 21.7893 19.4142 21.4142C19.7893 21.0391 20 20.5304 20 20V8L14 2Z" stroke="currentColor" strokeWidth="2" fill="none"/>
          <path d="M14 2V8H20" stroke="currentColor" strokeWidth="2"/>
          <path d="M16 13H8" stroke="currentColor" strokeWidth="2"/>
          <path d="M16 17H8" stroke="currentColor" strokeWidth="2"/>
          <path d="M10 9H9H8" stroke="currentColor" strokeWidth="2"/>
        </svg>
      )
    },
    {
      title: 'Model Optimization',
      description: 'Optimize AI models for better performance and lower costs without sacrificing quality.',
      features: [
        'Model architecture optimization',
        'Parameter tuning',
        'Inference optimization',
        'Resource allocation optimization'
      ],
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="2"/>
          <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1 1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" stroke="currentColor" strokeWidth="2"/>
        </svg>
      )
    },
    {
      title: 'API Cost Management',
      description: 'Reduce API costs through intelligent usage patterns and provider optimization.',
      features: [
        'Multi-provider optimization',
        'Request batching strategies',
        'Caching implementation',
        'Rate limiting optimization'
      ],
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" stroke="currentColor" strokeWidth="2"/>
          <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" stroke="currentColor" strokeWidth="2"/>
        </svg>
      )
    },
    {
      title: 'Infrastructure Optimization',
      description: 'Optimize your AI infrastructure for maximum efficiency and minimum costs.',
      features: [
        'Cloud resource optimization',
        'Auto-scaling implementation',
        'Cost monitoring setup',
        'Performance tracking'
      ],
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <rect x="2" y="3" width="20" height="14" rx="2" ry="2" stroke="currentColor" strokeWidth="2" fill="none"/>
          <path d="M8 21V17" stroke="currentColor" strokeWidth="2"/>
          <path d="M16 21V17" stroke="currentColor" strokeWidth="2"/>
          <path d="M12 17V21" stroke="currentColor" strokeWidth="2"/>
        </svg>
      )
    },
    {
      title: 'Ongoing Monitoring',
      description: 'Continuous monitoring and optimization to maintain cost savings over time.',
      features: [
        'Real-time cost tracking',
        'Performance monitoring',
        'Automated optimization',
        'Monthly reports'
      ],
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path d="M9 17V7H21V17H9Z" stroke="currentColor" strokeWidth="2" fill="none"/>
          <path d="M3 7V17" stroke="currentColor" strokeWidth="2"/>
          <path d="M9 12H21" stroke="currentColor" strokeWidth="2"/>
        </svg>
      )
    },
    {
      title: 'Custom Solutions',
      description: 'Tailored optimization strategies for your specific industry and use cases.',
      features: [
        'Industry-specific optimization',
        'Custom monitoring dashboards',
        'Integration with existing tools',
        'Dedicated optimization team'
      ],
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
          <circle cx="12" cy="12" r="6" stroke="currentColor" strokeWidth="2"/>
          <circle cx="12" cy="12" r="2" fill="currentColor"/>
        </svg>
      )
    }
  ]

  return (
    <section id="services" className="services">
      <div className="container">
        <div className="section-header">
          <h2>Our AI Optimization Services</h2>
          <p>Comprehensive solutions to reduce your AI costs while improving performance</p>
        </div>
        
        <div className="services-grid">
          {services.map((service, index) => (
            <div key={index} className="service-card">
              <div className="service-icon">{service.icon}</div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-description">{service.description}</p>
              <ul className="service-features">
                {service.features.map((feature, featureIndex) => (
                  <li key={featureIndex}>{feature}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="services-cta">
          <div className="cta-content">
            <h3>Ready to Optimize Your AI Costs?</h3>
            <p>Get a free assessment of your current AI spending and potential savings</p>
            <button className="btn-primary btn-large">Get Free Assessment</button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Services 