import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../App.css';

function Hero() {
  const navigate = useNavigate(); 


  const redirectToForm = () => {
    navigate('/user-form');
  };

  return (
    <section className="hero">
      <div className="hero-content">
        <h1 className="hero-title">Ace Your Interviews with Confidence</h1>
        <p className="hero-description">Your personal interview trainer, offering domain-specific questions and real-time feedback.</p>
        <button className="cta-button" onClick={redirectToForm}>Get Started</button>
      </div>
    </section>
  );
}

export default Hero;
