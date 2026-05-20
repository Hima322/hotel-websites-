
export default function Owner() {
  return (
    <section id="owner" className="py-24 px-6 lg:px-16 bg-dark">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-[380px_1fr] gap-14 lg:gap-20 items-center">

          {/* Photo */}
          <div className="relative">
            <div className="relative">
              <img
                src="/assets/papa.png"
                alt="Hotel Owner"
                className="w-full h-[500px] object-cover object-top"
                style={{ filter: 'grayscale(15%) contrast(1.05)' }}
              />
              {/* Inner border frame */}
              <div className="absolute inset-6 border border-gold-500/30 pointer-events-none" />
              {/* Gold strip at bottom */}
              <div className="absolute bottom-0 left-0 right-0 bg-gold-500 px-5 py-3 flex justify-between items-center">
                <div>
                  <div className="font-display text-dark text-lg font-semibold">Mr. SANJAY DEV PANDEY</div>
                  <div className="text-dark/70 text-[10px] tracking-widest uppercase">Founder & Managing Director</div>
                </div>
                <span className="text-dark text-2xl">✦</span>
              </div>
            </div>
          </div>

          {/* Info */}
          <div>
            <p className="text-xs tracking-[0.3em] text-gold-400 uppercase mb-3">Our Story</p>
            <h2 className="font-display text-4xl lg:text-5xl font-light leading-tight">
              A Vision Born from <span className="text-gold-400 italic">Passion</span>
            </h2>
            <div className="w-14 h-px bg-gold-500 my-6" />

            <blockquote className="font-display text-xl lg:text-2xl font-light italic text-cream leading-relaxed border-l-2 border-gold-500 pl-5 mb-6">
              "Our guests are our family. Every smile, every comfort, every memory created here — that is our true reward."
            </blockquote>

            <p className="text-cream/70 text-sm leading-relaxed mb-4">
              Mr. Sanjay Dev Pandey founded Hotel K.D. and Marriage Lawn with a simple but powerful dream — to create a place in Robertsganj where families could celebrate life's greatest moments in comfort and dignity.
            </p>
            <p className="text-cream/70 text-sm leading-relaxed mb-8">
              With roots deeply embedded in the local community of Sonbhadra, Mr.Sanjay Dev built this hotel from the ground up, personally overseeing every detail from the architecture to the recruitment of staff who share his philosophy of heartfelt hospitality.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 mb-8">
              {[
                { num: '02+', lbl: 'Years Experience' },
                { num: '27', lbl: 'Rooms & Suites' },
                { num: '50+', lbl: 'Events Hosted' },
              ].map((s, i) => (
                <div key={i} className="border border-gold-500/20 p-4 text-center">
                  <div className="font-display text-2xl text-gold-400 font-semibold">{s.num}</div>
                  <div className="text-[10px] tracking-widest text-cream/50 mt-1 uppercase">{s.lbl}</div>
                </div>
              ))}
            </div>

            {/* Contact details */}
            <div className="flex flex-wrap gap-5">
              <div className="flex items-center gap-2 text-sm text-cream/70">
                <span className="text-gold-400">📧</span> kdhotelrobertsganj@gmail.com
              </div>
              <div className="flex items-center gap-2 text-sm text-cream/70">
                <span className="text-gold-400">📞</span> +91 7355750251
              </div>
              <div className="flex items-center gap-2 text-sm text-cream/70">
                <span className="text-gold-400">📍</span> Beechhi, Robertsganj, UP
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
