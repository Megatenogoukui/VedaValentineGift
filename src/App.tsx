import './styles.css';
import Landing from './components/Landing';
import MemorySection from './components/MemorySection';
import Gallery from './components/Gallery';
import Reasons from './components/Reasons';
import Future from './components/Future';
import FinalMessage from './components/FinalMessage';
import { useEffect } from 'react';

// This is a placeholder for the data that will be used in the components
const memories = [
  {
    sectionNumber: '01',
    title: 'The Day Everything Changed',
    date: 'Our First Meeting',
    text: "The day I first met you, after we had already started talking, is a moment I’ll never forget. I was waiting on my scooty near the main gate of IIT Bombay, and when I saw you walking towards me, my heart started racing like crazy. For a few seconds, I was completely speechless .I didn’t know what to say or do, I just kept looking at you. It felt unreal, like everything around me had slowed down.Then we went for a ride to the lake, and when you kept your hand on my shoulder, I felt this strange mix of happiness, nervousness, and comfort all at once. In that moment, I knew something had changed inside me. It wasn’t just a meeting anymore, it felt like the beginning of something really special for me.",
image: 'https://res.cloudinary.com/dvwb1vnub/image/upload/v1771073124/IMG_6692_f35nct.jpg',
    alt: 'Our first meeting',
    alternate: false,
  },
  {
    sectionNumber: '02',
    title: 'The ‘We’re Not Dating Yet’ Date',
    date: 'When We Started This Adventure',
    text: 'Our first date wasn’t even an “official” date. I somehow gathered the courage to ask you out, and we went for lunch during our office break. I still remember we ordered a sandwich, and you insisted on paying your share because u said very clearly, we were not dating yet. Honestly, that hit me a little, but I didn’t show it . I just smiled and kept the hope that one day I’d win your heart.And today… you still pay the bills, but with my phone 😌. Which is completely fair, considering you’re my wife anyway.On top of that, we even got caught by security because they thought we were college students. You were so scared, and I was trying to act calm, but inside I was panicking too. Still, we figured it out together and sorted everything. Looking back, it makes me smile even our “almost date” came with a little adventure, and somehow that made it even more memorable.',
    image: 'https://res.cloudinary.com/dvwb1vnub/image/upload/v1771073117/IMG_6707_krvx4r.jpg',
    alt: 'Our first date',
    alternate: true,
  },
  {
    sectionNumber: '03',
    title: 'The Calls That Meant Everything',
    date: 'When Screens Felt Like Home',
    text: "After office, Discord became our place, where we spent hours together laughing endlessly, you making funny faces, me calling you Dukkar, and both of us trying to hide from our parents like we were doing something wrong, when in reality we were just smiling at each other without wanting to get caught. Time would pass without us even realizing it, sometimes laughing so much that our cheeks hurt, sometimes fighting over the silliest and most pointless reasons, but even those little fights somehow brought us closer. And on some nights, we would even fall asleep together with our Discord still on, just knowing you were there on the other side of the screen made me feel calm, safe, and connected, like we were sharing the same space even when we were miles apart and looking back",
    image: 'https://res.cloudinary.com/dvwb1vnub/image/upload/v1771073142/IMG_7555_nb5nzt.jpg',
    alt: 'Overcoming challenges',
    alternate: false,
  },
  {
    sectionNumber: '04',
    title: 'Our First Real Test',
    date: 'From Laughter to Silence',
    text: "We went out to Colaba and had one of the best days together just us, walking around, shopping, laughing, enjoying our time like two kids in the middle of the city. I still remember how you turned into a complete kid while playing with that soap water balloon, and I couldn’t stop smiling just watching you. It felt carefree and perfect. But a few days later, everything changed when your mom saw the photos and we got caught, and suddenly it felt like our whole world came to a standstill. Even then, we found a way to stay together, just quietly, staying low for a few days. Honestly, those were some of the hardest days for me sleepless nights, constant overthinking, my mind filled with fear and questions but deep inside, I knew one thing for sure: no matter how tough it got, I didn’t want to give up on us.",
    image: 'https://res.cloudinary.com/dvwb1vnub/image/upload/v1771073148/IMG_8537_lsyh8b.jpg',
    alt: 'Our adventures',
    alternate: true,
  },
  {
    sectionNumber: '05',
    title: 'Together in the Storm',
    date: 'The Phase That Defined Us',
    text: "That phase was probably the toughest part of my life. I went through a huge financial scam and was completely broke literally down to zero. Everything felt uncertain, scary, and heavy, but through all of it, you never left my side. You came with me to the police station, stood next to me when I was at my lowest, and my only fear during that time was not wanting your name to get involved in any of this mess. Still, you stayed quietly, strongly, without any complaints. That was the moment I truly realized something deep inside me: this girl will not leave me in my bad times, and this is the girl I want to spend my entire life with. We didn’t just survive that phase, we crossed that obstacle together, and it made my love and respect for you grow in a way I can’t even put into words.",
    image: 'https://res.cloudinary.com/dvwb1vnub/image/upload/v1771073894/IMG_3156_1_zptoi9.jpg',
    alt: 'Our adventures',
    alternate: true,
  },
  {
    sectionNumber: '05',
    title: 'The Lift That Knows Our Story',
    date: 'When We Stole Time',
    text: "Back when we were working in the same office where we first met, there were two lifts one for people and one for cargo. The cargo lift was slower, quieter, and somehow became our little secret place. We used to sneak into it, hiding from everyone, just to steal a few moments together. That lift is so special to me because that’s where you kissed me for the first time, and I still remember how my heart almost jumped out of my chest. It felt exciting, risky, and strangely intimate, like we had created our own tiny world inside that lift. We shared so many memories there some innocent, some a little naughty and even today, just thinking about that lift makes me smile because it reminds me how crazy and deeply in love we were becoming.",
    image: 'https://res.cloudinary.com/dvwb1vnub/image/upload/v1771073114/f3eeec3f-da30-482d-9fa5-4f8fe67ebbbe_etfazn.jpg',
    alt: 'Our adventures',
    alternate: true,
  },
  {
    sectionNumber: '07',
    title: 'The Date That Was Worth the Wait',
    date: 'My Birthday, Our First Real Date',
    text: "This was finally our real first date, after I slowly managed to remove all the bricks from the wall you had built around your heart for love. And somehow, the universe made it happen on the perfect day my birthday, 19th October. We watched Shinchan, and you were watching it like a small kid, fully invested, while I was just laughing at you more than the show. We laughed so much, had so much fun, and everything felt easy and happy. But the funniest part of all it was our first proper date and you didn’t even take a bath, you just came as it is 😭. I still remember how I kept teasing you for that, and honestly, I’m never going to let you forget it for the rest of my life. That day wasn’t just special because it was a date it was special because it finally felt like us, without walls, without fear, just love and laughter.",
    image: 'https://res.cloudinary.com/dvwb1vnub/image/upload/v1771073149/IMG_9133_klig81.jpg',
    alt: 'Our adventures',
    alternate: true,
  },
];

function App() {
  useEffect(() => {
    // Create floating hearts animation
    const createFloatingHearts = () => {
      const container = document.getElementById('heartsContainer');
      if (!container) return;
      const heartCount = 20;

      for (let i = 0; i < heartCount; i++) {
        const heart = document.createElement('div');
        heart.className = 'floating-heart';
        heart.innerHTML = '♡';
        heart.style.cssText = `
            position: absolute;
            font-size: ${Math.random() * 30 + 20}px;
            color: rgba(255, 107, 157, ${Math.random() * 0.3 + 0.1});
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            animation: floatHeart ${Math.random() * 10 + 15}s linear infinite;
            animation-delay: ${Math.random() * 5}s;
            pointer-events: none;
        `;
        container.appendChild(heart);
      }
    };

    // Add CSS animation for floating hearts
    const style = document.createElement('style');
    style.textContent = `
    @keyframes floatHeart {
        0% {
            transform: translateY(0) rotate(0deg);
            opacity: 0;
        }
        10% {
            opacity: 1;
        }
        90% {
            opacity: 1;
        }
        100% {
            transform: translateY(-100vh) rotate(360deg);
            opacity: 0;
        }
    }
`;
    document.head.appendChild(style);

    createFloatingHearts();

    // Intersection Observer for scroll animations
    const observerOptions = {
      threshold: 0.2,
      rootMargin: '0px 0px -100px 0px',
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, observerOptions);

    const sections = document.querySelectorAll('.memory-section, .gallery-section, .reasons-section, .future-section, .final-section');
    sections.forEach((section) => {
      observer.observe(section);
    });

    // Custom cursor with heart trail
    const addCustomCursor = () => {
      let mouseX = 0;
      let mouseY = 0;

      document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;

        // Create heart trail on mouse move (throttled)
        if (Math.random() > 0.9) {
          createCursorHeart(mouseX, mouseY);
        }
      });

      const createCursorHeart = (x: number, y: number) => {
        const heart = document.createElement('div');
        heart.innerHTML = '♡';
        heart.style.cssText = `
            position: fixed;
            left: ${x}px;
            top: ${y}px;
            color: rgba(255, 107, 157, 0.6);
            font-size: 20px;
            pointer-events: none;
            z-index: 9999;
            animation: cursorHeartFloat 1s ease-out forwards;
        `;
        document.body.appendChild(heart);

        setTimeout(() => {
          heart.remove();
        }, 1000);
      };

      // Add CSS for cursor heart animation
      const cursorStyle = document.createElement('style');
      cursorStyle.textContent = `
        @keyframes cursorHeartFloat {
            0% {
                transform: translateY(0) scale(1);
                opacity: 1;
            }
            100% {
                transform: translateY(-50px) scale(0.5);
                opacity: 0;
            }
        }
    `;
      document.head.appendChild(cursorStyle);
    };

    addCustomCursor();

    // Progress indicator
    const createProgressIndicator = () => {
      const progressBar = document.createElement('div');
      progressBar.id = 'progressBar';
      progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        height: 4px;
        background: linear-gradient(90deg, #ff6b9d 0%, #ffd7e0 100%);
        z-index: 10000;
        transition: width 0.3s ease;
    `;
      document.body.appendChild(progressBar);

      window.addEventListener('scroll', () => {
        const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (window.scrollY / windowHeight) * 100;
        progressBar.style.width = scrolled + '%';
      });
    };

    createProgressIndicator();

    // Add sparkle effect on section titles when they come into view
    const titleObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const title = entry.target;
            createSparkles(title as HTMLElement);
          }
        });
      },
      { threshold: 0.5 }
    );

    document.querySelectorAll('.section-title').forEach((title) => {
      titleObserver.observe(title);
    });

    const createSparkles = (element: HTMLElement) => {
      const rect = element.getBoundingClientRect();

      for (let i = 0; i < 5; i++) {
        const sparkle = document.createElement('div');
        sparkle.innerHTML = '✨';
        sparkle.style.cssText = `
            position: fixed;
            left: ${rect.left + Math.random() * rect.width}px;
            top: ${rect.top + Math.random() * rect.height}px;
            font-size: ${Math.random() * 20 + 15}px;
            pointer-events: none;
            z-index: 1000;
            animation: sparkleFloat 2s ease-out forwards;
        `;
        document.body.appendChild(sparkle);

        setTimeout(() => sparkle.remove(), 2000);
      }
    };

    const sparkleStyle = document.createElement('style');
    sparkleStyle.textContent = `
    @keyframes sparkleFloat {
        0% {
            transform: translateY(0) scale(0);
            opacity: 0;
        }
        50% {
            opacity: 1;
        }
        100% {
            transform: translateY(-100px) scale(1);
            opacity: 0;
        }
    }
`;
    document.head.appendChild(sparkleStyle);

    // Easter egg: Click on the heart icon multiple times
    let heartClickCount = 0;
    const heartIcon = document.querySelector('.heart-icon');

    if (heartIcon) {
      heartIcon.addEventListener('click', () => {
        heartClickCount++;

        if (heartClickCount === 5) {
          createHeartExplosion();
          heartClickCount = 0;
        }
      });
    }

    const createHeartExplosion = () => {
      for (let i = 0; i < 30; i++) {
        const heart = document.createElement('div');
        heart.innerHTML = '♡';
        heart.style.cssText = `
            position: fixed;
            left: 50%;
            top: 50%;
            font-size: 30px;
            color: #ff6b9d;
            pointer-events: none;
            z-index: 10000;
            animation: explodeHeart 2s ease-out forwards;
            animation-delay: ${i * 0.05}s;
        `;

        const angle = (Math.PI * 2 * i) / 30;
        const distance = Math.random() * 300 + 200;
        heart.style.setProperty('--tx', Math.cos(angle) * distance + 'px');
        heart.style.setProperty('--ty', Math.sin(angle) * distance + 'px');

        document.body.appendChild(heart);
        setTimeout(() => heart.remove(), 2500);
      }
    };

    const explosionStyle = document.createElement('style');
    explosionStyle.textContent = `
    @keyframes explodeHeart {
        0% {
            transform: translate(-50%, -50%) scale(1);
            opacity: 1;
        }
        100% {
            transform: translate(calc(-50% + var(--tx)), calc(-50% + var(--ty))) scale(0);
            opacity: 0;
        }
    }
`;
    document.head.appendChild(explosionStyle);

    console.log('💝 Memory Journey loaded successfully! Made with love. 💝');
  }, []);

  return (
    <>
      <div className="hearts-container" id="heartsContainer"></div>
      <Landing />
      {memories.map((memory, index) => (
        <MemorySection key={index} {...memory} />
      ))}
      <Gallery />
      <Reasons />
      <Future />
      <FinalMessage />
    </>
  );
}

export default App;
