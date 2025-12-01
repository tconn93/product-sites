import React from 'react';
import './Features.css';

function Features() {
  return (
    <div className="features-container" id="features">
      <h2>Features</h2>
      <div className="features-grid">
        <div className="feature-item">
          <h3>Custom AI Prompting</h3>
          <p>Train Tyler's AI to make calls exactly how you want. Fine-tune its communication style, sales pitch, and response handling for optimal results.</p>
        </div>
        <div className="feature-item">
          <h3>Multiple LLM Providers</h3>
          <p>Leverage the power of leading AI models. Tyler AI is integrated with Anthropic, OpenAI, Xai, Google's Gemini, and Groq.</p>
        </div>
        <div className="feature-item">
          <h3>Multiple Voice Selection</h3>
          <p>Choose from a wide array of lifelike voices powered by ElevenLabs API, ensuring natural and engaging conversations.</p>
        </div>
        <div className="feature-item">
          <h3>Duplicate Detection</h3>
          <p>Automatically identify and remove duplicate leads to ensure your outreach efforts are always efficient and targeted.</p>
        </div>
        <div className="feature-item">
          <h3>CSV Lead Loading</h3>
          <p>Effortlessly import your lead lists using CSV files, making lead management simple and streamlined.</p>
        </div>
        <div className="feature-item">
          <h3>Seamless CRM Integration</h3>
          <p>Automatically log call outcomes and update lead information directly into your existing CRM systems, streamlining your workflow.</p>
        </div>
        <div className="feature-item">
          <h3>Pre-recorded & Custom Voicemails</h3>
          <p>Set up personalized pre-recorded voicemails or craft custom messages for various scenarios to ensure a consistent brand voice.</p>
        </div>
        <div className="feature-item">
          <h3>Multiple Concurrent Calls</h3>
          <p>Maximize productivity with the ability to handle multiple calls per user simultaneously, scaling your outreach efforts effortlessly.</p>

      </div>
    </div>
    </div>
  );
}

export default Features;
