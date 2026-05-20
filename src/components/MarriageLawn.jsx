const LAWN_FEATURES = [
  { icon: '👥', label: '500+ Guest Capacity', desc: 'Open-air lawn accommodating large weddings and baraats.' },
  { icon: '💡', label: 'Premium Lighting', desc: 'Fairy lights, LED panels, and decorative chandeliers included.' },
  { icon: '🌸', label: 'Floral Decoration', desc: 'Custom floral mandap and stage decoration by expert decorators.' },
  { icon: '🍱', label: 'Catering Service', desc: 'In-house catering with vegetarian and non-vegetarian menus.' },
  { icon: '🎵', label: 'Sound & DJ', desc: 'Professional sound system and DJ setup available on request.' },
  { icon: '📸', label: 'Photo Zones', desc: 'Dedicated pre-wedding and event photography zones on premises.' },
];

export default function MarriageLawn() {
  return (
    <section id="lawn" className="py-24 px-6 lg:px-16">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Text */}
          <div>
            <p className="text-xs tracking-[0.3em] text-gold-400 uppercase mb-3">Wedding & Events</p>
            <h2 className="font-display text-4xl lg:text-5xl font-light leading-tight">
              Grand <span className="text-gold-400 italic">Marriage</span><br />Lawn & Banquet
            </h2>
            <div className="w-14 h-px bg-gold-500 my-6" />
            <p className="text-cream/70 text-sm leading-relaxed mb-5">
              Make your most cherished moments unforgettable at Hotel K.D.'s grand marriage lawn and air-conditioned banquet hall. From intimate ceremonies to grand receptions with 500+ guests, we have you covered.
            </p>
            <p className="text-cream/70 text-sm leading-relaxed mb-8">
              Our experienced event management team handles every detail — from floral arrangements and lighting to catering and entertainment — so you can simply enjoy your special day.
            </p>

            <div className="grid sm:grid-cols-2 gap-4">
              {LAWN_FEATURES.map((f, i) => (
                <div key={i} className="border border-gold-500/20 p-4 hover:border-gold-500/50 transition-colors">
                  <div className="text-2xl mb-2">{f.icon}</div>
                  <div className="text-sm font-medium text-cream mb-1">{f.label}</div>
                  <div className="text-xs text-cream/55 leading-relaxed">{f.desc}</div>
                </div>
              ))}
            </div>

            <a
              href="#contact"
              className="inline-block mt-8 bg-gold-500 text-dark px-8 py-3.5 text-xs tracking-[0.2em] uppercase font-medium hover:bg-gold-300 transition-colors duration-300"
            >
              Enquire for Events →
            </a>
          </div>

          {/* Images */}
          <div className="grid grid-cols-2 gap-3">
            <img
              src="https://images.unsplash.com/photo-1519741497674-611481863552?w=600&q=80"
              alt="Marriage Lawn"
              className="w-full h-60 object-cover"
            />
            <img
              src="https://images.unsplash.com/photo-1532712938310-34cb3982ef74?w=600&q=80"
              alt="Wedding Decor"
              className="w-full h-60 object-cover mt-10"
            />
            <img
              src="https://images.unsplash.com/photo-1478146896981-b80fe463b330?w=600&q=80"
              alt="Banquet Hall"
              className="w-full h-60 object-cover"
            />
            <img
              src="https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=600&q=80"
              alt="Event Setup"
              className="w-full h-60 object-cover mt-10"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
