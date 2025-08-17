import React from 'react'

const Process: React.FC = () => {
  const processSteps = [
    {
      phase: 'Discovery',
      title: 'Initial Consultation & Assessment',
      description: 'We start by understanding your business, current AI usage, and optimization goals.',
      details: [
        'Free initial consultation call',
        'Current AI cost analysis',
        'Usage pattern assessment',
        'Optimization goal setting'
      ],
      duration: '1-2 days',
      icon: '🔍'
    },
    {
      phase: 'Analysis',
      title: 'Deep Dive Program Analysis',
      description: 'We analyze each AI program individually to understand inputs, outputs, and optimization opportunities.',
      details: [
        'Program-by-program cost breakdown',
        'Input/output pattern analysis',
        'Performance benchmarking',
        'Optimization opportunity identification'
      ],
      duration: '3-5 days',
      icon: '📊'
    },
    {
      phase: 'Strategy',
      title: 'Optimization Strategy Development',
      description: 'Create tailored optimization strategies for each program based on your specific needs and constraints.',
      details: [
        'Custom optimization strategies',
        'Cost-benefit analysis',
        'Implementation roadmap',
        'Risk assessment'
      ],
      duration: '2-3 days',
      icon: '🎯'
    },
    {
      phase: 'Implementation',
      title: 'Optimization Implementation',
      description: 'Implement optimizations with minimal disruption to your existing workflows and operations.',
      details: [
        'Phased implementation approach',
        'Real-time monitoring during changes',
        'Performance validation',
        'Team training and documentation'
      ],
      duration: '1-2 weeks',
      icon: '⚡'
    },
    {
      phase: 'Monitoring',
      title: 'Ongoing Monitoring & Optimization',
      description: 'Continuous monitoring and optimization to ensure sustained cost savings and performance improvements.',
      details: [
        'Real-time cost tracking',
        'Performance monitoring',
        'Monthly optimization reports',
        'Continuous improvement recommendations'
      ],
      duration: 'Ongoing',
      icon: '📈'
    }
  ]

  return (
    <section id="process" className="process">
      <div className="container">
        <div className="section-header">
          <h2>Our Optimization Process</h2>
          <p>A systematic approach to AI cost optimization that delivers measurable results</p>
        </div>
        
        <div className="process-timeline">
          {processSteps.map((step, index) => (
            <div key={index} className="process-step">
              <div className="step-header">
                <div className="step-phase">{step.phase}</div>
                <div className="step-icon">{step.icon}</div>
                <div className="step-duration">{step.duration}</div>
              </div>
              <div className="step-content">
                <h3 className="step-title">{step.title}</h3>
                <p className="step-description">{step.description}</p>
                <ul className="step-details">
                  {step.details.map((detail, detailIndex) => (
                    <li key={detailIndex}>{detail}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        <div className="process-results">
          <div className="results-header">
            <h3>Expected Results</h3>
            <p>What you can expect from our optimization process</p>
          </div>
          <div className="results-grid">
            <div className="result-card">
              <div className="result-icon">💰</div>
              <h4>30-60% Cost Reduction</h4>
              <p>Average cost savings across all AI programs</p>
            </div>
            <div className="result-card">
              <div className="result-icon">⚡</div>
              <h4>Improved Performance</h4>
              <p>Better response times and reliability</p>
            </div>
            <div className="result-card">
              <div className="result-icon">📊</div>
              <h4>Better Visibility</h4>
              <p>Clear insights into AI costs and usage</p>
            </div>
            <div className="result-card">
              <div className="result-icon">🔄</div>
              <h4>Sustained Optimization</h4>
              <p>Ongoing improvements and cost control</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Process 