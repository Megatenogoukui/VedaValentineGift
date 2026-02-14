import React from 'react';

interface MemorySectionProps {
  sectionNumber: string;
  title: string;
  date: string;
  text: string;
  image: string;
  alt: string;
  alternate: boolean;
}

const MemorySection = ({
  sectionNumber,
  title,
  date,
  text,
  image,
  alt,
  alternate,
}: MemorySectionProps) => {
  const containerClassName = `memory-container ${alternate ? 'reverse' : ''}`;
  const sectionClassName = `memory-section ${alternate ? 'alternate' : ''}`;

  const scrollToNextSection = (e: React.MouseEvent<HTMLButtonElement>) => {
    const currentSection = (e.target as HTMLElement).closest('section');
    if (currentSection) {
      let nextSection = currentSection.nextElementSibling;
      while (
        nextSection &&
        !nextSection.matches(
          '.memory-section, .gallery-section, .reasons-section, .future-section, .final-section'
        )
      ) {
        nextSection = nextSection.nextElementSibling;
      }
      if (nextSection) {
        nextSection.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <section className={sectionClassName} data-section={sectionNumber}>
      <div className={containerClassName}>
        <div className="memory-content slide-in-left">
          <span className="section-number">{sectionNumber}</span>
          <h2 className="section-title">{title}</h2>
          <p className="memory-date">{date}</p>
          <p className="memory-text">{text}</p>
          <button className="next-section-btn" onClick={scrollToNextSection}>
            Next Chapter →
          </button>
        </div>

        {/* PREMIUM IMAGE BLOCK */}
        <div className="memory-image slide-in-right">
          <img className="bg" src={image} alt="" />
          <img
            className="fg"
            src={image}
            alt={alt}
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.parentElement!.innerHTML = `<div class='placeholder-image'><span>Add your photo here:<br>${image}</span></div>`;
            }}
          />
        </div>
      </div>
    </section>
  );
};

export default MemorySection;
