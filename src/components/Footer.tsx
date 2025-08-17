import React from 'react'

const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <div className="footer-logo">
              <div className="logo-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <rect width="24" height="24" rx="6" fill="#1a5f3c"/>
                  <path d="M6 15C6 12 9 9 12 9C15 9 18 12 18 15" stroke="#4ade80" strokeWidth="1.5" fill="none"/>
                  <path d="M7.5 13.5C7.5 11.25 9.75 10.5 12 10.5C14.25 10.5 16.5 11.25 16.5 13.5" stroke="#4ade80" strokeWidth="1.5" fill="none"/>
                  <path d="M9 12C9 10.5 10.5 10.5 12 10.5C13.5 10.5 15 10.5 15 12" stroke="#4ade80" strokeWidth="1.5" fill="none"/>
                  <rect x="10.5" y="15" width="3" height="1.5" fill="#4ade80"/>
                </svg>
              </div>
              <span className="logo-text">bonsai</span>
            </div>
            <p className="footer-tagline">AI COST SAVINGS & OPTIMIZATION</p>
            <p className="footer-description">
              Helping small to medium companies optimize their AI costs and improve efficiency 
              without the complexity of managing it themselves.
            </p>
          </div>

          <div className="footer-section">
            <h4>Services</h4>
            <ul className="footer-links">
              <li><a href="#services">AI Program Audit</a></li>
              <li><a href="#services">Model Optimization</a></li>
              <li><a href="#services">API Cost Management</a></li>
              <li><a href="#services">Infrastructure Optimization</a></li>
              <li><a href="#services">Ongoing Monitoring</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Company</h4>
            <ul className="footer-links">
              <li><a href="#how-it-works">How It Works</a></li>
              <li><a href="#process">Our Process</a></li>
              <li><a href="#pricing">Pricing</a></li>
              <li><a href="#contact">Contact</a></li>
              <li><a href="/about">About Us</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Resources</h4>
            <ul className="footer-links">
              <li><a href="/blog">Blog</a></li>
              <li><a href="/case-studies">Case Studies</a></li>
              <li><a href="/guides">AI Cost Guides</a></li>
              <li><a href="/webinars">Webinars</a></li>
              <li><a href="/support">Support</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Contact</h4>
            <div className="footer-contact">
              <p>📧 hello@bonsai.ai</p>
              <p>📞 +1 (555) 123-4567</p>
              <p>🏢 San Francisco, CA</p>
            </div>
            <div className="footer-social">
              <a href="#" className="social-link">LinkedIn</a>
              <a href="#" className="social-link">Twitter</a>
              <a href="#" className="social-link">GitHub</a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-legal">
            <p>&copy; 2024 Bonsai AI. All rights reserved.</p>
            <div className="legal-links">
              <a href="/privacy">Privacy Policy</a>
              <a href="/terms">Terms of Service</a>
              <a href="/cookies">Cookie Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer 