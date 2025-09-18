import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

function Leaderboard() {
  const [scores, setScores] = useState([]);

  useEffect(() => {
    const fetchLeaderboard = async () => {
      const response = await fetch('/api/leaderboard');
      const data = await response.json();
      setScores(data);
    };
    fetchLeaderboard();
  }, []);

  return (
    <motion.div className="leaderboard" initial={{ x: 100, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.2 }}>
      <h2>🏅 Leaderboard</h2>
      <table>
        <thead>
          <tr>
            <th>Rank</th>
            <th>WPM</th>
            <th>Accuracy</th>
          </tr>
        </thead>
        <tbody>
          {scores.map((score, index) => (
            <tr key={score.id}>
              <td>{index + 1}</td>
              <td>{score.wpm}</td>
              <td>{score.accuracy}%</td>
            </tr>
          ))}
        </tbody>
      </table>
    </motion.div>
  );
}

export default Leaderboard;