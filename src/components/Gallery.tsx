const Gallery = () => {
  const photos = [
    { src: 'Images/IMG_9406.JPG', caption: 'Us, in our golden moment.' },
    { src: 'Images/IMG_9120.JPG', caption: 'Carrying my whole world.' },
    { src: 'Images/IMG_8462.JPG', caption: 'First drink, but I was already high on you.' },
    { src: 'Images/IMG_7667.JPG', caption: 'Just my Dukkar being cute.' },
    { src: 'Images/IMG_0354.jpg', caption: 'Watching others get married, dreaming of us.' },
    { src: 'Images/IMG_0400.JPG', caption: 'In her arms, even the waves feel calm.' },
  ];

  const handleError = (e: React.SyntheticEvent<HTMLImageElement, Event>, index: number) => {
    const target = e.target as HTMLImageElement;
    target.src = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='400'%3E%3Crect fill='%23ffd7e0' width='400' height='400'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='18' fill='%23ff6b9d'%3EPhoto ${
      index + 1
    }%3C/text%3E%3C/svg%3E`;
  };

  return (
    <section className="gallery-section" data-section="3">
      <div className="gallery-header">
        <span className="section-number">03</span>
        <h2 className="section-title">Moments That Made Us</h2>
        <p className="section-subtitle">The beautiful chaos of our everyday love</p>
      </div>
      <div className="photo-grid">
        {photos.map((photo, index) => (
          <div className="photo-item" style={{ '--delay': `${(index + 1) * 0.1}s` } as React.CSSProperties} key={index}>
            <img src={photo.src} alt="Beautiful moment" onError={(e) => handleError(e, index)} />
            <div className="photo-overlay">
              <p>{photo.caption}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Gallery;