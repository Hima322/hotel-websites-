import { AMENITIES } from '../data/hotelData';

export default function Amenities() {
  return (
    <section id="amenities" className="py-24 px-6 lg:px-16 bg-dark-2">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-xl mx-auto mb-16">
          <p className="text-xs tracking-[0.3em] text-gold-400 uppercase mb-3">Hotel Facilities</p>
          <h2 className="font-display text-4xl lg:text-5xl font-light">
            World-Class <span className="text-gold-400 italic">Amenities</span>
          </h2>
          <div className="w-14 h-px bg-gold-500 mx-auto my-5" />
        </div>

        <div
          className="grid grid-cols-2 lg:grid-cols-4"
          style={{ gap: '1px', background: 'rgba(201,168,76,0.15)' }}
        >
          {AMENITIES.map((a, i) => (
            <div
              key={i}
              className="bg-dark-2 p-8 text-center hover:bg-dark transition-colors duration-300 group"
            >
              <div className="text-3xl mb-3 group-hover:scale-110 transition-transform duration-300">{a.icon}</div>
              <h3 className="font-display text-lg text-cream mb-2">{a.title}</h3>
              <p className="text-xs text-cream/50 leading-relaxed">{a.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
