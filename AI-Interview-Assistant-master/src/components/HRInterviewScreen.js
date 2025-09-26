
import React from 'react';
import { useNavigate } from 'react-router-dom';
import "../App.css";

const HRInterviewScreen = () => {
  const navigate = useNavigate();

  const startInterview = () => {
    alert("Your HR interview has started. Good luck!");
    navigate('/mic-component');
  };

  return (
    <div className="hr-interview-container">
      <h1 className="bold-message">
        CONGRATULATIONS! YOU HAVE REACHED YOUR FINAL MOCK INTERVIEW PROCEDURE
      </h1>
      <p className="intro-message">
        Now let's start your HR interview where your voice will be recorded. Here are some tips to stay calm:
      </p>
      <ul className="tips-list">
        <li>Take a deep breath before answering each question.</li>
        <li>Maintain a confident tone and speak clearly.</li>
        <li>Keep your answers concise and to the point.</li>
        <li>Think positively and smile during your responses.</li>
        <li>Don't rush; it's okay to take a moment to think.</li>
      </ul>
      <button onClick={startInterview} className="start-interview-button">
        Start Interview
      </button>
    </div>
  );
};

export default HRInterviewScreen;
