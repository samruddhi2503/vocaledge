import React from 'react';
import '../App.css';

function Header() {
  return (
    <header className="header">
      <div className="logo">
        VocalEdge: <span className="tagline">Your Personal Interview Trainer</span>
      </div>
      <div className="blog-button">Blog</div>
    </header>
  );
}

export default Header;
