import { useState, useEffect } from 'react';

const SLIDES = [
  {
    url: '/assets/Hero.png',
    label: 'Luxury Hotel Experience',
  },
  {
    url: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1800&q=90',
    label: 'Grand Marriage Lawn',
  },
  {
    url: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1800&q=90',
    label: 'Elegant Interiors',
  },
  {
    url: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=1800&q=90',
    label: 'Beautiful Weddings',
  },
  {
    url: 'https://images.unsplash.com/photo-1596701062351-8ac031d26e2d?w=1800&q=90',
    label: 'Premium Suites',
  },
];

export default function Hero() {
  const [current, setCurrent] = useState(0);

  // Auto slide every 4 sec
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % SLIDES.length);
    }, 4000);

    return () => clearInterval(timer);
  }, []);

  const goTo = (index) => {
    setCurrent(index);
  };

  return (
    <section
      id="home"
      className="relative h-screen flex items-center justify-center text-center overflow-hidden"
    >
      {/* Background Slides */}
      {SLIDES.map((slide, i) => (
        <div
          key={i}
          className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ${
            i === current ? 'opacity-100' : 'opacity-0'
          }`}
          style={{
            backgroundImage: `url(${slide.url})`,
          }}
        />
      ))}

      {/* Dark Overlay */}
      <div
        className="absolute inset-0 z-10"
        style={{
          background:
            'linear-gradient(to bottom, rgba(26,22,16,0.15) 0%, rgba(26,22,16,0.3) 55%, rgba(26,22,16,0.5) 100%)',
        }}
      />

      {/* Hero Content */}
      <div className="relative z-20 max-w-4xl px-6">
        <div className="inline-block border border-gold-500 px-5 py-1.5 text-gold-400 text-xs tracking-[0.3em] uppercase mb-6">
          ★ Robertsganj's Premier Hotel & Marriage Venue ★
        </div>

        <h1 className="font-display font-light leading-tight text-5xl md:text-7xl lg:text-8xl">
          Hotel <span className="text-gold-400 italic">K.D.</span>
          <br />
          <span className="text-3xl md:text-4xl lg:text-5xl font-light italic text-cream/90">
            & Marriage Lawn
          </span>
        </h1>

        <p className="mt-5 text-cream/70 text-sm tracking-widest font-light">
          P3C5+6XX, Robertsganj, Beechhi · Uttar Pradesh 231216
        </p>

        <div className="mt-3 flex items-center justify-center gap-2">
          <span className="text-gold-400 text-sm">★★★★</span>
          <span className="text-cream/60 text-xs">
            3.6 · 19 Google Reviews
          </span>
        </div>

        <div className="mt-8 flex flex-wrap gap-4 justify-center">
          <a
            href="#booking"
            className="bg-gold-500 text-dark px-8 py-3.5 text-xs tracking-[0.2em] uppercase font-medium hover:bg-gold-300 transition"
          >
            Reserve Your Stay
          </a>

          <a
            href="#lawn"
            className="border border-cream/30 text-cream px-8 py-3.5 text-xs tracking-[0.2em] uppercase hover:border-gold-400 hover:text-gold-400 transition"
          >
            Marriage Lawn →
          </a>
        </div>
      </div>

      {/* Dots */}
      <div className="absolute bottom-20 left-1/2 -translate-x-1/2 z-20 flex gap-3">
        {SLIDES.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            className={`rounded-full transition-all ${
              i === current
                ? 'w-8 h-2 bg-gold-400'
                : 'w-2 h-2 bg-white/30'
            }`}
          />
        ))}
      </div>

      {/* Prev Button */}
      <button
        onClick={() =>
          goTo((current - 1 + SLIDES.length) % SLIDES.length)
        }
        className="absolute left-6 top-1/2 -translate-y-1/2 z-20 w-10 h-10 border border-white/20 text-white hover:border-gold-400"
      >
        ‹
      </button>

      {/* Next Button */}
      <button
        onClick={() => goTo((current + 1) % SLIDES.length)}
        className="absolute right-6 top-1/2 -translate-y-1/2 z-20 w-10 h-10 border border-white/20 text-white hover:border-gold-400"
      >
        ›
      </button>

      {/* Slide Label */}
      <div className="absolute bottom-20 right-8 z-20 text-right">
        <p className="text-[10px] tracking-[0.2em] text-white/50 uppercase">
          {SLIDES[current].label}
        </p>
        <p className="text-[10px] tracking-widest text-gold-500">
          {String(current + 1).padStart(2, '0')} /{' '}
          {String(SLIDES.length).padStart(2, '0')}
        </p>
      </div>
    </section>
  );
}