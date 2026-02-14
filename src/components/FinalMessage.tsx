const FinalMessage = () => {
  return (
    <section className="final-section" data-section="8">
      <div className="final-content">
        <div className="heart-burst">
          <span style={{'--i': 1} as React.CSSProperties}>♡</span>
          <span style={{'--i': 2} as React.CSSProperties}>♡</span>
          <span style={{'--i': 3} as React.CSSProperties}>♡</span>
          <span style={{'--i': 4} as React.CSSProperties}>♡</span>
          <span style={{'--i': 5} as React.CSSProperties}>♡</span>
        </div>
        <h2 className="final-title">Thank You</h2>
        <p className="final-message">
          For choosing me. For loving me. For being you.
          <br />
          <br />
          Meeting you was fate, becoming your friend was a choice, but falling in love with you was beyond my control.
          <br />
          <br />
          You are my best decision, my greatest adventure, my home.
          <br />
          <br />
          I am so incredibly grateful for every moment we've shared, and I can't wait for all the moments yet to come.
          <br />
          <br />
          <strong>You are, and always will be, the best thing that ever happened to me.</strong>
          <br />
          <br />
          Happy Valentine's Day, my love. ♡
        </p>
        <div className="signature">
          Forever yours,
          <br />
          <span className="your-name">Abhishek Naik</span>
        </div>
      </div>
    </section>
  );
};

export default FinalMessage;
