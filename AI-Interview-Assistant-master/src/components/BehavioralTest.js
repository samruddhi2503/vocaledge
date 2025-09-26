import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../App.css'; 

function BehavioralTest() {
  const navigate = useNavigate();

  const handleStartTest = () => {
    alert('Starting the behavioral screening test!');
    navigate('/test-screen');
  };

  return (
    <section className="behavioral-test">
      <div className="test-container">
        <h1 className="test-title">Behavioral Screening Test</h1>
        <div className="test-info">
          <p>
            This test will evaluate your behavior and decision-making in various scenarios.
            Please read the rules and guidelines before starting the test.
          </p>
          <h2>Rules and Guidelines:</h2>
          <ul>
            <li>Answer each question honestly based on your experiences and beliefs.</li>
            <li>You cannot skip questions or go back to previous ones.</li>
            <li>The test will be timed, and each question has a time limit of 2 minutes.</li>
            <li>Make sure you are in a quiet environment without distractions.</li>
          </ul>
        </div>
        <button onClick={handleStartTest} className="start-test-btn">
          Start Test
        </button>
      </div>
    </section>
  );
}

export default BehavioralTest;
