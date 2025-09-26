import React, { useState } from 'react';

function Dashboard({ transcriptions = [] }) {
  const [screeningScore, setScreeningScore] = useState(0);
  const [behavioralScore, setBehavioralScore] = useState(0);
  const [hrScore, setHrScore] = useState(0);
  const [updatedTranscriptions, setUpdatedTranscriptions] = useState(transcriptions);
  const [showRecommendations, setShowRecommendations] = useState(false);


  const handleScoreInput = (event, round) => {
    const score = parseInt(event.target.value, 10);

    if (round === 'screening') {
      setScreeningScore(score);
    } else if (round === 'behavioral') {
      setBehavioralScore(score);
    } else if (round === 'hr') {
      setHrScore(score);
    }
  };


  const getScoreTip = (round, score) => {
    let tip = '';
    if (round === 'screening') {
      if (score === 10) {
        tip = 'Excellent! You aced the screening round.';
      } else if (score >= 7) {
        tip = 'Good job! But there is room for improvement.';
      } else {
        tip = 'Consider reviewing the screening process. Try to improve your responses.';
      }
    } else if (round === 'behavioral') {
      if (score === 10) {
        tip = 'Great work! Your behavioral responses were spot on.';
      } else if (score >= 7) {
        tip = 'Well done! Focus on making your responses even more impactful.';
      } else {
        tip = 'Work on showcasing your experiences more effectively in the behavioral round.';
      }
    } else if (round === 'hr') {
      if (score === 10) {
        tip = 'Perfect! Your HR round responses were on point.';
      } else if (score >= 7) {
        tip = 'Nice job! Consider speaking with more confidence in HR interviews.';
      } else {
        tip = 'Work on improving your answers to HR questions and boost your confidence.';
      }
    }
    return tip;
  };


  const handleScoreSubmit = () => {
    const totalScore = screeningScore + behavioralScore + hrScore;

    alert(`Your total score is ${totalScore} out of 30.`);


    alert(`Screening Round Tip: ${getScoreTip('screening', screeningScore)}`);
    alert(`Behavioral Round Tip: ${getScoreTip('behavioral', behavioralScore)}`);
    alert(`HR Round Tip: ${getScoreTip('hr', hrScore)}`);


    setShowRecommendations(true);
  };

  return (
    <div className="dashboard-container">
      <h2>Let's Score your performance</h2>
      <ul>
        {updatedTranscriptions.length > 0 ? (
          updatedTranscriptions.map((transcription, index) => (
            <li key={index}>
              <strong>{`Transcription ${index + 1}:`}</strong> {transcription.text} 
              (Score: {transcription.score})
            </li>
          ))
        ) : (
          <p>Yay! You've successfully passed all the rounds! THANK YOU FOR YOUR TIME! 😊</p>
        )}
      </ul>

      <div>
        <h3>Enter Your Scores for Each Round</h3>
        
        <div>
          <label>Screening Round Score:</label>
          <input
            type="number"
            value={screeningScore}
            onChange={(e) => handleScoreInput(e, 'screening')}
            placeholder="Enter Screening Round score"
            max={10}
            min={0}
          />
        </div>

        <div>
          <label>Behavioral Round Score:</label>
          <input
            type="number"
            value={behavioralScore}
            onChange={(e) => handleScoreInput(e, 'behavioral')}
            placeholder="Enter Behavioral Round score"
            max={10}
            min={0}
          />
        </div>

        <div>
          <label>HR Round Score:</label>
          <input
            type="number"
            value={hrScore}
            onChange={(e) => handleScoreInput(e, 'hr')}
            placeholder="Enter HR Round score"
            max={10}
            min={0}
          />
        </div>

        <button onClick={handleScoreSubmit}>Submit Scores</button>
      </div>

      {showRecommendations && (
        <div className="recommendations-container">
          <h3>Recommendations for Improvement</h3>
          <div className="recommendation-section">
            <h4>YouTube Videos</h4>
            <ul>
              <li>
                <a href="https://www.youtube.com/watch?v=dQw4w9WgXcQ" target="_blank" rel="noopener noreferrer">
                  How to Ace Screening Interviews
                </a>
              </li>
              <li>
                <a href="https://www.youtube.com/watch?v=3jWRrafhO7M" target="_blank" rel="noopener noreferrer">
                  Behavioral Interview Tips and Tricks
                </a>
              </li>
              <li>
                <a href="https://www.youtube.com/watch?v=2N_1ssWv_y4" target="_blank" rel="noopener noreferrer">
                  Succeeding in HR Rounds: Key Strategies
                </a>
              </li>
            </ul>
          </div>

          <div className="recommendation-section">
            <h4>Preparation Websites</h4>
            <ul>
              <li>
                <a href="https://www.indeed.com/career-advice/interviewing" target="_blank" rel="noopener noreferrer">
                  Indeed Career Advice
                </a>
              </li>
              <li>
                <a href="https://www.glassdoor.com/Interview/index.htm" target="_blank" rel="noopener noreferrer">
                  Glassdoor Interview Tips
                </a>
              </li>
              <li>
                <a href="https://www.thebalancecareers.com/" target="_blank" rel="noopener noreferrer">
                  The Balance Careers
                </a>
              </li>
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}

export default Dashboard;
