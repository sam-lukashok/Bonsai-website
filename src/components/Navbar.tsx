import React, { useState } from 'react'

const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="nav-logo">
          <div className="logo-icon">
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
              <rect width="32" height="32" rx="8" fill="#1a5f3c"/>
              <path d="M8 20C8 16 12 12 16 12C20 12 24 16 24 20" stroke="#4ade80" strokeWidth="2" fill="none"/>
              <path d="M10 18C10 15 13 13 16 13C19 13 22 15 22 18" stroke="#4ade80" strokeWidth="2" fill="none"/>
              <path d="M12 16C12 14 14 14 16 14C18 14 20 14 20 16" stroke="#4ade80" strokeWidth="2" fill="none"/>
              <rect x="14" y="20" width="4" height="2" fill="#4ade80"/>
            </svg>
          </div>
          <span className="logo-text">bonsai</span>
        </div>
        
        <div className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
          <a href="#how-it-works" className="nav-link">How It Works</a>
          <a href="#services" className="nav-link">Services</a>
          <a href="#process" className="nav-link">Process</a>
          <a href="#pricing" className="nav-link">Pricing</a>
          <a href="#contact" className="nav-link">Contact</a>
        </div>
        
        <div className="nav-cta">
          <button className="btn-primary">Get Started</button>
        </div>
        
        <div className="nav-toggle" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </nav>
  )
}

export default Navbar 