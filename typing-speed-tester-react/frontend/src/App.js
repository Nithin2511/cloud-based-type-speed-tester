import React, { useState, useEffect } from 'react';
import TypingTest from './components/TypingTest';
import Leaderboard from './components/Leaderboard';
import Badges from './components/Badges';
import './App.css';
import { motion } from 'framer-motion';

function App() {
  const [gameEnded, setGameEnded] = useState(false);
  const [newBadges, setNewBadges] = useState([]);
  const [leaderboardKey, setLeaderboardKey] = useState(0);

  const handleGameEnd = (badges) => {
    setNewBadges(badges);
    setGameEnded(true);
    // Force leaderboard to re-fetch data by changing its key
    setLeaderboardKey(prevKey => prevKey + 1);
  };

  const handleRestart = () => {
    setGameEnded(false);
    setNewBadges([]);
  };

  return (
    <div className="App">
      <motion.div
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="title-container"
      >
        <h1>Typing Speed Challenge 🎮</h1>
        <p>Improve your typing skills through fun and competition! [cite: 13]</p>
      </motion.div>

      <div className="main-content">
        <div className="test-container">
          <TypingTest onGameEnd={handleGameEnd} onRestart={handleRestart} />
        </div>
        <div className="side-container">
          <Leaderboard key={leaderboardKey} />
          <Badges newBadges={newBadges} />
        </div>
      </div>
    </div>
  );
}

export default App;