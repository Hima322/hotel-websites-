const FEATURES = [
  '24/7 Front Desk Service',
  'Free High-Speed WiFi',
  'Marriage Lawn & Banquet',
  'Multi-Cuisine Restaurant',
  'Air-Conditioned Rooms',
  'CCTV Security System',
  'Free Ample Parking',
  'Room Service Available',
];

export default function About() {
  return (
    <section id="about" className="py-24 px-6 lg:px-16">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        {/* Image */}
        <div className="relative">
          <img
            src="https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80"
            alt="Hotel Lobby"
            className="w-full h-[500px] object-cover"
          />
          <div className="absolute bottom-[-1.5rem] right-[-1.5rem] w-40 h-40 border border-gold-500/40 -z-10 hidden lg:block" />
          <div className="absolute top-6 left-[-1.5rem] bg-gold-500 text-dark px-4 py-2 text-xs tracking-widest uppercase font-medium hidden lg:block">
            Est. 2009
          </div>
          {/* Rating badge */}
          <div className="absolute bottom-6 left-6 bg-dark/90 border border-gold-500/30 px-4 py-3 backdrop-blur-sm">
            <div className="text-gold-400 text-sm">★★★★</div>
            <div className="text-cream text-xs mt-1">3.6 / 5 on Google</div>
            <div className="text-cream/50 text-[10px]">19 Reviews</div>
          </div>
        </div>

        {/* Text */}
        <div>
          <p className="text-xs tracking-[0.3em] text-gold-400 uppercase mb-3">Welcome to Hotel K.D.</p>
          <h2 className="font-display text-4xl lg:text-5xl font-light leading-tight">
            Robertsganj's Finest <span className="text-gold-400 italic">Hotel</span><br />& Marriage Venue
          </h2>
          <div className="w-14 h-px bg-gold-500 my-6" />
          <p className="text-cream/70 leading-relaxed text-sm mb-4">
            Hotel K.D. and Marriage Lawn is Robertsganj's most trusted destination for comfortable stays and grand celebrations. Conveniently located at Beechhi, our property combines warm Indian hospitality with modern amenities.
          </p>
          <p className="text-cream/70 leading-relaxed text-sm mb-8">
            Whether you are a business traveller seeking a peaceful night's rest, a family on vacation, or planning a wedding, engagement, or reception — our dedicated team ensures every moment is memorable.
          </p>

          <div className="grid grid-cols-2 gap-3">
            {FEATURES.map((f, i) => (
              <div key={i} className="flex items-center gap-2.5 text-sm text-cream/85">
                <span className="w-1.5 h-1.5 bg-gold-500 flex-shrink-0" />
                {f}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
