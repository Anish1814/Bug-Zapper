"use client";

import React, { useState, useEffect } from 'react';

const randomFrom = (list) => list[Math.floor(Math.random() * list.length)];

const eulogies = [
  "In the end, the bugs were just too numerous. Your clicking days are over.",
  "You fought valiantly, but the insect horde prevailed. Better luck next time!",
  "The bugs have taken over. Your score of {score} will be remembered... poorly.",
  "Game over, player. The bugs win. Try again if you dare."
];

const emojis = ['🐛', '🪲', '🦟'];

const generateBug = () => {
  const id = Math.random().toString(36).substr(2, 9);
  const x = Math.random() * (window.innerWidth - 100);
  const y = Math.random() * (window.innerHeight - 200) + 100; // avoid top area
  const emoji = emojis[Math.floor(Math.random() * emojis.length)];
  const size = Math.random() * 30 + 20; // 20-50px
  return { id, x, y, emoji, size };
};

const punchlines = [
  "You can't kill what you don't understand.",
  "Every click is a mistake. A beautiful, beautiful mistake.",
  "They're not multiplying. You're just bad at math.",
  "Pro tip: Don't click. You're only making it worse.",
  "99 bugs on the wall... you clicked one. Now there are 198."
];

const punchlineCount = punchlines.length;

const quips = [
  "Nice going, genius!",
  "It called its friend!",
  "You just promoted it!",
  "Bug HR has been notified.",
  "That's not how this works!",
  "Keep clicking, it's working!"
];

const BugZapper = () => {
  const [screen, setScreen] = useState('home');
  const [highScore, setHighScore] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('bugzapper-highscore');
      const parsed = saved ? Number(saved) : 0;
      return Number.isFinite(parsed) ? parsed : 0;
    }
    return 0;
  });
  const [score, setScore] = useState(0);
  const [bugs, setBugs] = useState([]);
  const [quip, setQuip] = useState('');
  const [punchlineIndex, setPunchlineIndex] = useState(0);
  const [clickCount, setClickCount] = useState(0);
  const [lostEulogy, setLostEulogy] = useState('');

  const persistHighScore = (value) => {
    try {
      localStorage.setItem('bugzapper-highscore', String(value));
    } catch (error) {
      console.error('High score save failed:', error);
    }
  };



  const startGame = () => {
    setScreen('game');
    setScore(0);
    setClickCount(0);
    setBugs([generateBug(), generateBug(), generateBug()]);
  };

  const handleBugClick = (bugId) => {
    setBugs(prev => {
      const newBugs = prev.filter(b => b.id !== bugId);
      newBugs.push(generateBug());
      newBugs.push(generateBug());      if (newBugs.length > 50) {
        if (score > highScore) {
          persistHighScore(score);
          setHighScore(score);
        }
        setLostEulogy(randomFrom(eulogies).replace('{score}', String(score)));
        setScreen('lost');
      }      return newBugs;
    });

    setScore(prev => prev + 1);
    setClickCount(prev => prev + 1);

    const randomQuip = randomFrom(quips);
    setQuip(randomQuip);
    setTimeout(() => setQuip(''), 1200);
  };

  const giveUp = () => {
    if (score > highScore) {
      setHighScore(score);
      persistHighScore(score);
    }
    setScreen('home');
  };

  useEffect(() => {
    if (screen === 'home') {
      const interval = setInterval(() => {
        setPunchlineIndex(prev => (prev + 1) % punchlineCount);
      }, 3000);
      return () => clearInterval(interval);
    }
  }, [screen]);



  const styles = `
    @import url('https://fonts.googleapis.com/css2?family=Press+Start+2P&display=swap');

    .container {
      width: 100vw;
      height: 100vh;
      background: linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 100%);
      color: #00ff00;
      font-family: 'Press Start 2P', monospace;
      overflow: hidden;
      position: relative;
    }

    .scanlines {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: repeating-linear-gradient(
        0deg,
        rgba(0, 255, 0, 0.03) 0px,
        rgba(0, 255, 0, 0.03) 1px,
        transparent 1px,
        transparent 2px
      );
      pointer-events: none;
      z-index: 10;
    }

    .home {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      height: 100%;
      text-align: center;
    }

    .title {
      font-size: 3rem;
      color: #ff0000;
      text-shadow: 0 0 10px #ff0000, 0 0 20px #ff0000;
      margin-bottom: 2rem;
    }

    .rotating-bug {
      font-size: 5rem;
      animation: rotate 2s linear infinite;
      margin: 2rem 0;
    }

    @keyframes rotate {
      from { transform: rotate(0deg); }
      to { transform: rotate(360deg); }
    }

    .punchline {
      font-size: 1rem;
      color: #ffff00;
      margin: 2rem 0;
      min-height: 3rem;
      display: flex;
      align-items: center;
    }

    .start-button {
      background: linear-gradient(45deg, #ff0000, #ff6600);
      border: none;
      color: white;
      padding: 1rem 2rem;
      font-size: 1.5rem;
      font-family: inherit;
      cursor: pointer;
      border-radius: 10px;
      box-shadow: 0 0 20px rgba(255, 0, 0, 0.5);
      transition: all 0.3s;
    }

    .start-button:hover {
      transform: scale(1.1);
      box-shadow: 0 0 30px rgba(255, 0, 0, 0.8);
    }

    .high-score {
      position: absolute;
      top: 2rem;
      right: 2rem;
      font-size: 1rem;
    }

    .game {
      position: relative;
      width: 100%;
      height: 100%;
    }

    .stats {
      position: absolute;
      top: 1rem;
      left: 1rem;
      font-size: 0.8rem;
      color: #00ff00;
    }

    .bug {
      position: absolute;
      cursor: pointer;
      animation: wiggle 1s ease-in-out infinite;
      transition: transform 0.2s;
    }

    .bug:hover {
      transform: scale(1.2);
    }

    @keyframes wiggle {
      0%, 100% { transform: rotate(0deg); }
      25% { transform: rotate(-5deg); }
      75% { transform: rotate(5deg); }
    }

    .quip {
      position: absolute;
      background: rgba(0, 0, 0, 0.8);
      color: #ffff00;
      padding: 0.5rem;
      border-radius: 5px;
      font-size: 0.8rem;
      pointer-events: none;
      z-index: 5;
      animation: fadeInOut 1.2s ease-in-out;
    }

    @keyframes fadeInOut {
      0%, 100% { opacity: 0; }
      50% { opacity: 1; }
    }

    .give-up {
      position: absolute;
      top: 1rem;
      right: 1rem;
      background: #666;
      border: none;
      color: white;
      padding: 0.5rem 1rem;
      font-family: inherit;
      cursor: pointer;
      border-radius: 5px;
    }

    .lost {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      height: 100%;
      text-align: center;
      background: rgba(0, 0, 0, 0.9);
    }

    .lost-title {
      font-size: 2rem;
      color: #ff0000;
      margin-bottom: 2rem;
    }

    .eulogy {
      font-size: 1rem;
      color: #ffff00;
      margin-bottom: 2rem;
      max-width: 600px;
    }

    .restart-button {
      background: #00ff00;
      border: none;
      color: black;
      padding: 1rem 2rem;
      font-size: 1rem;
      font-family: inherit;
      cursor: pointer;
      border-radius: 10px;
    }
  `;

  if (screen === 'home') {
    return (
      <div className="container">
        <style>{styles}</style>
        <div className="scanlines"></div>
        <div className="home">
          <h1 className="title">BugZapper 3000</h1>
          <div className="rotating-bug">🐛</div>
          <div className="punchline">{punchlines[punchlineIndex]}</div>
          <button className="start-button" onClick={startGame}>SQUASH &apos;EM</button>
          <div className="high-score">High Score: {highScore}</div>
        </div>
      </div>
    );
  }

  if (screen === 'game') {
    return (
      <div className="container">
        <style>{styles}</style>
        <div className="scanlines"></div>
        <div className="game">
          <div className="stats">
            Bugs: {bugs.length} | Clicks: {clickCount} | Score: {score}
          </div>
          {bugs.map(bug => (
            <div
              key={bug.id}
              className="bug"
              style={{
                left: `${bug.x}px`,
                top: `${bug.y}px`,
                fontSize: `${bug.size}px`
              }}
              onClick={() => handleBugClick(bug.id)}
            >
              {bug.emoji}
            </div>
          ))}
          {quip && (
            <div className="quip" style={{ left: '50%', top: '50%', transform: 'translate(-50%, -50%)' }}>
              {quip}
            </div>
          )}
          <button className="give-up" onClick={giveUp}>Give Up</button>
        </div>
      </div>
    );
  }

  if (screen === 'lost') {
    return (
      <div className="container">
        <style>{styles}</style>
        <div className="scanlines"></div>
        <div className="lost">
          <h2 className="lost-title">YOU LOST</h2>
          <p className="eulogy">{lostEulogy}</p>
          <button className="restart-button" onClick={() => setScreen('home')}>Try Again</button>
        </div>
      </div>
    );
  }

  return null;
};

export default BugZapper;