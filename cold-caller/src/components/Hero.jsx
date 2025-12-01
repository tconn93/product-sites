import React from 'react';
import './Hero.css'; // Assuming you'll create this CSS file

function Hero() {
  return (
    <div className="hero-container">
      <h1>Tyler's AI: Your Ultimate Cold Calling Agent</h1>
      <p>Transform your sales outreach with Tyler's AI, an intelligent and customizable cold calling solution.</p>
      <div className="hero-btns">
        <button className="btn primary">Get Started</button>
        <a href="https://www.loom.com/share/6bb07076325d4a53b55ee3ea825e7e31" ><button className="btn secondary">Learn More</button></a>
      </div>
    </div>
  );
}

export default Hero;
