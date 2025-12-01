import React from 'react';
import './Navbar.css'; // Assuming you'll create this CSS file

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <a href="/" className="navbar-logo">
          {/* Placeholder for your company logo */}
          Tyler's AI
        </a>
        <ul className="nav-menu">
          <li className="nav-item">
            <a href="#features" className="nav-links">
              Features
            </a>
          </li>
          <li className="nav-item">
            <a href="#pricing" className="nav-links">
              Pricing
            </a>
          </li>
          <li className="nav-item">
            <a href="#contact" className="nav-links">
              Email Us
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
