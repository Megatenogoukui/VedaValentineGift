const Future = () => {
  return (
    <section className="future-section" data-section="7">
      <div className="future-content">
        <span className="section-number">07</span>
        <h2 className="section-title">Our Future Awaits</h2>
        <p className="future-text">
          I can't wait to see where life takes us. I dream of all the adventures we haven't had yet, the places we'll
          explore, the memories we'll create. Every day with you is a gift, and I'm so excited for all our tomorrows.
          Whatever comes, I want to face it with you by my side.
        </p>
        <div className="future-image">
          <img
            src="https://res.cloudinary.com/dvwb1vnub/image/upload/v1771073132/IMG_0427_pylldt.jpg"
            alt="Our future together"
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              if (target.parentElement) {
                target.parentElement.innerHTML =
                  "<div class='placeholder-image'><span>Add your photo here:<br>photos/future.jpg</span></div>";
              }
            }}
          />
        </div>
      </div>
    </section>
  );
};

export default Future;
