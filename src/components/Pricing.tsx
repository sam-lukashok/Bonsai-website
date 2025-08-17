import React, { useState } from 'react'

const Pricing: React.FC = () => {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('monthly')

  const plans = [
    {
      name: 'Starter',
      description: 'Perfect for small companies with basic AI needs',
      monthlyPrice: 999,
      annualPrice: 899,
      features: [
        'AI program audit (up to 5 programs)',
        'Basic optimization recommendations',
        'Monthly cost monitoring',
        'Email support',
        '30-day implementation'
      ],
      popular: false,
      icon: '🌱'
    },
    {
      name: 'Professional',
      description: 'Ideal for growing companies with multiple AI programs',
      monthlyPrice: 2499,
      annualPrice: 2249,
      features: [
        'AI program audit (up to 15 programs)',
        'Advanced optimization strategies',
        'Real-time cost monitoring',
        'Priority support',
        '2-week implementation',
        'Custom dashboards',
        'Monthly optimization reports'
      ],
      popular: true,
      icon: '🚀'
    },
    {
      name: 'Enterprise',
      description: 'For large companies with complex AI infrastructure',
      monthlyPrice: 4999,
      annualPrice: 4499,
      features: [
        'Unlimited AI program audit',
        'Custom optimization solutions',
        'Advanced monitoring & alerts',
        'Dedicated account manager',
        '1-week implementation',
        'Custom integrations',
        'Weekly optimization reports',
        '24/7 priority support'
      ],
      popular: false,
      icon: '🏢'
    }
  ]

  return (
    <section id="pricing" className="pricing">
      <div className="container">
        <div className="section-header">
          <h2>Simple, Transparent Pricing</h2>
          <p>Choose the plan that fits your AI optimization needs</p>
        </div>

        <div className="billing-toggle">
          <span className={billingCycle === 'monthly' ? 'active' : ''}>Monthly</span>
          <button 
            className={`toggle-switch ${billingCycle === 'annual' ? 'active' : ''}`}
            onClick={() => setBillingCycle(billingCycle === 'monthly' ? 'annual' : 'monthly')}
          >
            <span className="toggle-slider"></span>
          </button>
          <span className={billingCycle === 'annual' ? 'active' : ''}>
            Annual <span className="save-badge">Save 10%</span>
          </span>
        </div>

        <div className="pricing-grid">
          {plans.map((plan, index) => (
            <div key={index} className={`pricing-card ${plan.popular ? 'popular' : ''}`}>
              {plan.popular && <div className="popular-badge">Most Popular</div>}
              <div className="plan-header">
                <div className="plan-icon">{plan.icon}</div>
                <h3 className="plan-name">{plan.name}</h3>
                <p className="plan-description">{plan.description}</p>
                <div className="plan-price">
                  <span className="currency">$</span>
                  <span className="amount">
                    {billingCycle === 'monthly' ? plan.monthlyPrice : plan.annualPrice}
                  </span>
                  <span className="period">/{billingCycle === 'monthly' ? 'month' : 'month'}</span>
                </div>
                {billingCycle === 'annual' && (
                  <div className="annual-savings">
                    Save ${(plan.monthlyPrice - plan.annualPrice) * 12}/year
                  </div>
                )}
              </div>
              <ul className="plan-features">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex}>{feature}</li>
                ))}
              </ul>
              <button className={`btn-plan ${plan.popular ? 'btn-primary' : 'btn-secondary'}`}>
                Get Started
              </button>
            </div>
          ))}
        </div>

        <div className="pricing-cta">
          <div className="cta-content">
            <h3>Need a Custom Solution?</h3>
            <p>Contact us for enterprise pricing and custom optimization packages</p>
            <button className="btn-primary">Contact Sales</button>
          </div>
        </div>

        <div className="pricing-guarantee">
          <div className="guarantee-content">
            <div className="guarantee-icon">✅</div>
            <div className="guarantee-text">
              <h4>30-Day Money-Back Guarantee</h4>
              <p>If you don't see at least 20% cost savings within 30 days, we'll refund your first month.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Pricing 