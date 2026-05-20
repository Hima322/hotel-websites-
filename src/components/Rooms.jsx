import { ROOMS } from '../data/hotelData';

export default function Rooms() {
  return (
    <section id="rooms" className="py-24 px-6 lg:px-16 bg-dark-2">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-xs tracking-[0.3em] text-gold-400 uppercase mb-3">Accommodation</p>
          <h2 className="font-display text-4xl lg:text-5xl font-light">
            Rooms & <span className="text-gold-400 italic">Suites</span>
          </h2>
          <div className="w-14 h-px bg-gold-500 mx-auto my-5" />
          <p className="text-cream/60 text-sm leading-relaxed">
            Each of our rooms is thoughtfully appointed for maximum comfort, featuring modern amenities, premium linen, and attentive service.
          </p>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-3 gap-0.5">
          {ROOMS.map((room, i) => (
            <div key={i} className="room-card relative overflow-hidden cursor-pointer group">
              <img
                src={room.img}
                alt={room.name}
                className="w-full h-96 lg:h-[420px] object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark/95 via-dark/20 to-transparent flex flex-col justify-end p-7 group-hover:from-dark/98 transition-all duration-500">
                <p className="text-[10px] tracking-[0.3em] text-gold-400 uppercase mb-1.5">{room.type}</p>
                <h3 className="font-display text-2xl font-light mb-1">{room.name}</h3>
                <p className="text-cream/60 text-sm">
                  From <span className="text-gold-400 text-lg font-display">{room.price}</span>/night
                </p>
                <p className="room-detail text-cream/65 text-xs leading-relaxed mt-3">{room.desc}</p>
                <a
                  href="#booking"
                  className="room-book-btn mt-4 self-start border border-gold-500 text-gold-400 text-xs tracking-widest uppercase px-4 py-2 hover:bg-gold-500 hover:text-dark transition-colors"
                >
                  Book This Room
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
