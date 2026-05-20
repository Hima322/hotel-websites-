import { TESTIMONIALS } from '../data/hotelData';

export default function Testimonials() {
  return (
    <section className="py-24 px-6 lg:px-16 bg-dark-2">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-xl mx-auto mb-14">
          <p className="text-xs tracking-[0.3em] text-gold-400 uppercase mb-3">Guest Reviews</p>
          <h2 className="font-display text-4xl lg:text-5xl font-light">
            What Our <span className="text-gold-400 italic">Guests</span> Say
          </h2>
          <div className="w-14 h-px bg-gold-500 mx-auto my-5" />
          <div className="flex items-center justify-center gap-3">
            <span className="text-gold-400 text-lg">★★★★</span>
            <span className="text-cream/60 text-sm">3.6 / 5 · 19 Google Reviews</span>
            <a
              href="https://maps.google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-gold-400 underline underline-offset-2"
            >
              View All Reviews ↗
            </a>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, i) => (
            <div key={i} className="border border-gold-500/20 p-8 hover:border-gold-500/40 transition-colors group">
              <div className="font-display text-5xl text-gold-400/30 leading-none mb-4 font-semibold">"</div>
              <div className="flex mb-4">
                {Array.from({ length: t.stars }).map((_, j) => (
                  <span key={j} className="text-gold-400 text-sm">★</span>
                ))}
              </div>
              <p className="text-cream/70 text-sm italic leading-relaxed mb-6">{t.text}</p>
              <div>
                <div className="text-xs tracking-widest uppercase text-gold-400">{t.author}</div>
                <div className="text-xs text-cream/40 mt-0.5">{t.location}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
