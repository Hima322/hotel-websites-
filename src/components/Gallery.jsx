import { GALLERY_IMAGES } from '../data/hotelData';

export default function Gallery() {
  return (
    <section id="gallery" className="py-24 px-6 lg:px-16 bg-dark-2">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-xl mx-auto mb-14">
          <p className="text-xs tracking-[0.3em] text-gold-400 uppercase mb-3">Visual Tour</p>
          <h2 className="font-display text-4xl lg:text-5xl font-light text-cream">
            Discover Our <span className="text-gold-400 italic">World</span>
          </h2>
          <div className="w-14 h-px bg-gold-500 mx-auto my-5" />
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 auto-rows-[220px] gap-1">
          {GALLERY_IMAGES.map((img, i) => (
            <div
              key={i}
              className={`overflow-hidden relative group ${img.span === 'tall' ? 'row-span-2' : ''} ${img.span === 'wide' ? 'col-span-2' : ''}`}
            >
              <img
                src={img.url}
                alt={img.label}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108"
                style={{ transition: 'transform 0.7s ease' }}
                onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.08)'}
                onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
              />
              <div className="absolute inset-0 bg-dark/0 group-hover:bg-dark/40 transition-colors duration-500 flex items-end p-4">
                <span className="text-cream text-xs tracking-widest uppercase opacity-0 group-hover:opacity-100 transition-opacity duration-300 border-b border-gold-400">
                  {img.label}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
