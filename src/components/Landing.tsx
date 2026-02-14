const Landing = () => {
  const startJourney = () => {
    const firstSection = document.querySelector('.memory-section');
    firstSection?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="landing" id="landing">
      <div className="landing-overlay"></div>
      <div className="landing-content">
        <div className="heart-icon">♡</div>
        <h1 className="main-title">Our Story</h1>
        <p className="subtitle">A journey through time, love, and beautiful memories</p>
        <button className="start-journey-btn" onClick={startJourney}>
          Begin Our Journey
          <span className="btn-arrow">→</span>
        </button>
      </div>
      <div className="scroll-indicator">
        <span>Scroll to explore</span>
        <div className="scroll-line"></div>
      </div>
    </section>
  );
};

export default Landing;
