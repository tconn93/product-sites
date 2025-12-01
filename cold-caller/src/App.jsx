import React from 'react';
import './App.css'; // Main App styling
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import Pricing from './components/Pricing';
import EmailContact from './components/EmailContact';

import Footer from './components/Footer';

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Features />
      <Pricing />
      <EmailContact />
      <Footer />
    </>
  );
}

export default App;
