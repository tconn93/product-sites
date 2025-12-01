import React from 'react';
import './Pricing.css';

function Pricing() {
  return (
    <div className="pricing-container" id="pricing">
      <h2>Pricing Plans*</h2>
      <div className="pricing-grid">
        <div className="pricing-card">
          <h3>Basic</h3>
          <p className="price">$65<span>/month</span></p>
          <ul>
            <li>1-2 Users</li>
            <li>BYOK for LLM, ElevenLabs, Deepgram</li>
            <li>Basic Features</li>
            <li>Email Support</li>
          </ul>
          <button className="btn primary">Choose Plan</button>
        </div>
        <div className="pricing-card featured">
          <h3>Pro</h3>
          <p className="price">$120<span>/month</span></p>
          <ul>
            <li>3-10 Users</li>
            <li>BYOK for LLM, ElevenLabs, Deepgram</li>
            <li>Advanced Features</li>
            <li>CRM Integration</li>
            <li>Priority Support</li>
          </ul>
          <button className="btn primary">Choose Plan</button>
        </div>
        <div className="pricing-card">
          <h3>Enterprise</h3>
          <p className="price">Contact Sales</p>
          <ul>
            <li>10+ Users</li>
            <li>Custom Features</li>
            <li>Dedicated Account Manager</li>
            <li>Advanced Analytics</li>
          </ul>
          <button className="btn primary">Contact Us</button>
        </div>
      </div>
      <p className="api-key-note">*Note: For full functionality, users must provide their own API keys for LLM, ElevenLabs, and Deepgram services.</p>
    </div>
  );
}

export default Pricing;
