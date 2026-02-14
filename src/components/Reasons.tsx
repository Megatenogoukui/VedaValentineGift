import React, { useState } from 'react';

const Reasons = () => {
  const reasons = [
    { icon: '✨', title: 'Your Smile', text: 'It lights up my entire world and makes everything better' },
    { icon: '💫', title: 'Your Kindness', text: 'The way you care for others inspires me every single day' },
    { icon: '🌟', title: 'Your Strength', text: 'You face challenges with grace and courage that amazes me' },
    { icon: '💝', title: 'Your Love', text: 'The way you love me makes me want to be a better person' },
    { icon: '🎭', title: 'Your Humor', text: 'You make me laugh even on my darkest days' },
    { icon: '🌈', title: 'Your Soul', text: 'The most beautiful person inside and out' },
  ];

  const [currentReasonIndex, setCurrentReasonIndex] = useState(0);

  const handleNextReason = () => {
    if (currentReasonIndex < reasons.length - 1) {
      setCurrentReasonIndex(currentReasonIndex + 1);
    } else {
      // Logic for when all reasons are displayed, e.g., show a final message or navigate away
      console.log("All reasons displayed!");
    }
  };

  const handlePreviousReason = () => {
    if (currentReasonIndex > 0) {
      setCurrentReasonIndex(currentReasonIndex - 1);
    }
  };

  const currentReason = reasons[currentReasonIndex];

  return (
    <section className="reasons-section" data-section="6">
      <div className="reasons-container">
        <span className="section-number">06</span>
        <h2 className="section-title">Why You're My Everything</h2>
        <p className="section-subtitle">Just a few of the infinite reasons I love you</p>

        <div className="reason-display">
          <div className="reason-content-wrapper">
            <div className="reason-icon-large">{currentReason.icon}</div>
            <h3 className="reason-title-large">{currentReason.title}</h3>
            <p className="reason-text-large">{currentReason.text}</p>
          </div>
          <div className="reason-navigation">
            <button onClick={handlePreviousReason} disabled={currentReasonIndex === 0} className="reason-nav-btn">
              ← Previous
            </button>
            <button onClick={handleNextReason} disabled={currentReasonIndex === reasons.length - 1} className="reason-nav-btn">
              Next →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Reasons;