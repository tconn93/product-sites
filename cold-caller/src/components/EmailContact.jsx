import React from 'react';
import './EmailContact.css';

function EmailContact() {
  return (
    <div className="email-contact-container" id="contact">
      <h2>Get in Touch</h2>
      <p>Interested in Tyler's AI? Email us directly to discuss your needs!</p>
      <a href="mailto:Tyler@tyler.ag" className="email-link">Tyler@tyler.ag</a>
    </div>
  );
}

export default EmailContact;
