// Info.js
import React from 'react';
import { useNavigate } from 'react-router-dom'; 
import '../App.css';

function Info() {
  const navigate = useNavigate(); 

  const handleButtonClick = () => {
    navigate('/apply');
  };

  return (
    <section className="info">
      <div className="form-content">
        <h1 className="form-title">Test Rounds Overview</h1>

        <div className="round">
          <h2>Round 1: Screening Test</h2>
          <p>
            This round will evaluate your domain knowledge and technical expertise. 
            Prepare by revising the basics of your field and practicing domain-specific questions.
          </p>
        </div>

        <div className="round">
          <h2>Round 2: Behavioral Analysis</h2>
          <p>
            In this round, your webcam will be activated to assess your non-verbal communication, confidence, and behavioral traits. 
            Ensure you are in a quiet, well-lit environment, and practice maintaining eye contact and a positive demeanor.
          </p>
        </div>

        <div className="round">
          <h2>Round 3: Mock Interview</h2>
          <p>
            The final round is a mock interview simulating a real-life interview scenario. 
            You will receive domain-specific questions and real-time feedback. 
            Prepare by practicing common interview questions and answers, and focus on your communication skills.
          </p>
        </div>

        <div className="start-button-container">
          <button className="start-button" onClick={handleButtonClick}>
            Wanna Start From Screening?
          </button>
        </div>
      </div>
    </section>
  );
}

export default Info;
