import React from 'react';

function Stats({ wpm, accuracy, timeRemaining }) {
  return (
    <div className="stats-container">
      <div className="stat-item">
        <div className="stat-value">{wpm}</div>
        <div className="stat-label">WPM</div>
      </div>
      <div className="stat-item">
        <div className="stat-value">{accuracy}%</div>
        <div className="stat-label">Accuracy</div>
      </div>
      <div className="stat-item">
        <div className="stat-value">{timeRemaining}</div>
        <div className="stat-label">Time</div>
      </div>
    </div>
  );
}

export default Stats;