const Gallery = () => {
  const photos = [
    { src: 'https://res.cloudinary.com/dvwb1vnub/image/upload/v1771073150/IMG_9406_kx10hr.jpg', caption: 'Us, in our golden moment.' },
    { src: 'https://res.cloudinary.com/dvwb1vnub/image/upload/v1771073150/IMG_9120_uedenf.jpg', caption: 'Carrying my whole world.' },
    { src: 'https://res.cloudinary.com/dvwb1vnub/image/upload/v1771073135/IMG_8462_accst6.jpg', caption: 'First drink, but I was already high on you.' },
    { src: 'https://res.cloudinary.com/dvwb1vnub/image/upload/v1771073133/IMG_7667_bfh1w5.jpg', caption: 'Just my Dukkar being cute.' },
    { src: 'https://res.cloudinary.com/dvwb1vnub/image/upload/v1771073113/IMG_0354_zpxgr9.jpg', caption: 'Watching others get married, dreaming of us.' },
    { src: 'https://res.cloudinary.com/dvwb1vnub/image/upload/v1771073119/IMG_0400_sopiyl.jpg', caption: 'In her arms, even the waves feel calm.' },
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