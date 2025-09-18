import React, { useState, useEffect, useRef } from 'react';
import Stats from './Stats';
import { motion } from 'framer-motion';

const GAME_TIME_SECONDS = 60;

function TypingTest({ onGameEnd, onRestart }) {
  const [text, setText] = useState('');
  const [userInput, setUserInput] = useState('');
  const [timeRemaining, setTimeRemaining] = useState(GAME_TIME_SECONDS);
  const [wpm, setWpm] = useState(0);
  const [accuracy, setAccuracy] = useState(100);
  const [isTestActive, setIsTestActive] = useState(false);
  const [isTestFinished, setIsTestFinished] = useState(false);
  const timerRef = useRef(null);

  const fetchText = async () => {
    const response = await fetch('/api/get_text');
    const data = await response.json();
    setText(data.text);
  };

  const startTest = () => {
    setIsTestActive(true);
    setIsTestFinished(false);
    timerRef.current = setInterval(() => {
      setTimeRemaining(prev => prev - 1);
    }, 1000);
  };

  const endTest = async () => {
    clearInterval(timerRef.current);
    setIsTestActive(false);
    setIsTestFinished(true);
    const finalWpm = calculateWpm(userInput.length);
    const finalAccuracy = calculateAccuracy();
    const response = await fetch('/api/submit_result', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ wpm: finalWpm, accuracy: finalAccuracy }),
    });
    const data = await response.json();
    onGameEnd(data.badges);
  };

  const restartTest = () => {
    onRestart();
    fetchText();
    setUserInput('');
    setTimeRemaining(GAME_TIME_SECONDS);
    setWpm(0);
    setAccuracy(100);
    setIsTestActive(false);
    setIsTestFinished(false);
    clearInterval(timerRef.current);
  };

  useEffect(() => {
    fetchText();
  }, []);

  useEffect(() => {
    if (timeRemaining <= 0 && isTestActive) {
      endTest();
    }
  }, [timeRemaining, isTestActive]);

  const calculateWpm = (charsTyped) => {
    const wordsTyped = charsTyped / 5;
    const timeElapsedMinutes = (GAME_TIME_SECONDS - timeRemaining) / 60;
    return timeElapsedMinutes > 0 ? Math.round(wordsTyped / timeElapsedMinutes) : 0;
  };

  const calculateAccuracy = () => {
    let correctChars = 0;
    for (let i = 0; i < userInput.length; i++) {
      if (userInput[i] === text[i]) {
        correctChars++;
      }
    }
    return userInput.length > 0 ? Math.round((correctChars / userInput.length) * 100) : 100;
  };

  const handleInputChange = (e) => {
    const value = e.target.value;
    if (isTestFinished) return;

    if (!isTestActive && value.length > 0) {
      startTest();
    }

    setUserInput(value);
    setWpm(calculateWpm(value.length)); // [cite: 58]
    setAccuracy(calculateAccuracy()); // [cite: 58]

    if (value.length === text.length) {
      endTest();
    }
  };

  const renderText = () => {
    return text.split('').map((char, index) => {
      let className = '';
      if (index < userInput.length) {
        className = char === userInput[index] ? 'correct' : 'incorrect';
      }
      return <span key={index} className={className}>{char}</span>;
    });
  };

  return (
    <motion.div className="typing-test" initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
      <Stats wpm={wpm} accuracy={accuracy} timeRemaining={timeRemaining} />
      <div className="text-display">{renderText()}</div>
      <textarea
        value={userInput}
        onChange={handleInputChange}
        className="text-input-area"
        placeholder="Start typing to begin..."
        disabled={isTestFinished}
      />
      <button onClick={restartTest} className="restart-btn">
        Restart Test
      </button>
    </motion.div>
  );
}

export default TypingTest;