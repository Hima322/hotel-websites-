import { useState } from 'react';

export default function Contact() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 6000);
  };

  const inputCls = "w-full bg-dark border border-gold-500/20 text-cream text-sm px-4 py-3 placeholder:text-cream/25 transition-colors";
  const labelCls = "block text-[10px] tracking-[0.2em] uppercase text-gold-400/80 mb-1.5";

  return (
    <section id="contact" className="py-24 px-6 lg:px-16 bg-dark">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16">

          {/* Info */}
          <div>
            <p className="text-xs tracking-[0.3em] text-gold-400 uppercase mb-3">Get in Touch</p>
            <h2 className="font-display text-4xl lg:text-5xl font-light leading-tight">
              We're Here<br />to <span className="text-gold-400 italic">Help</span>
            </h2>
            <div className="w-14 h-px bg-gold-500 my-6" />
            <p className="text-cream/65 text-sm leading-relaxed mb-8">
              Whether you want to book a room, enquire about our marriage lawn, or plan a special event, our team is available 24/7 to assist you.
            </p>

            <ul className="divide-y divide-gold-500/15">
              {[
                { label: 'Address', val: 'P3C5+6XX, Robertsganj, Beechhi\nUttar Pradesh 231216' },
                { label: 'Phone', val: '+91 94150 XXXXX\n+91 98765 XXXXX (WhatsApp)' },
                { label: 'Email', val: 'kdhotelrobertsganj@gmail.com\nreservations@kdhotel.in' },
                { label: 'Hours', val: 'Reception: 24 Hours / 7 Days\nCheck-in: 12:00 PM · Check-out: 11:00 AM' },
                { label: 'Google', val: '3.6 ★ · 19 Reviews\nSearch: HOTEL K D AND MARRIAGE LAWN' },
              ].map((item, i) => (
                <li key={i} className="flex gap-6 py-4">
                  <span className="text-gold-400 text-[10px] tracking-widest uppercase min-w-[70px] pt-0.5">{item.label}</span>
                  <span className="text-cream/70 text-sm leading-relaxed whitespace-pre-line">{item.val}</span>
                </li>
              ))}
            </ul>

            {/* Map placeholder */}
            <div className="mt-8 relative h-48 overflow-hidden border border-gold-500/20 flex items-center justify-center">
              <div className="map-grid absolute inset-0" />
              <div className="relative text-center">
                <div className="map-pin text-4xl">📍</div>
                <div className="text-cream/60 text-xs mt-2 tracking-wider">Robertsganj, Beechhi, UP</div>
              </div>
              <div className="absolute bottom-4 left-4 bg-dark-2/90 border border-gold-500/20 px-4 py-2">
                <div className="font-display text-gold-400 text-sm">Hotel K.D. & Marriage Lawn</div>
                <div className="text-cream/50 text-xs">P3C5+6XX, Robertsganj</div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="bg-dark-2 border border-gold-500/20 p-8 lg:p-10">
            <h3 className="font-display text-2xl text-gold-400 font-light mb-7">Send a Message</h3>
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <div>
                <label className={labelCls}>Your Name</label>
                <input type="text" required placeholder="Full name" className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>Email Address</label>
                <input type="email" required placeholder="your@email.com" className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>Phone Number</label>
                <input type="tel" placeholder="+91 98765 43210" className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>Subject</label>
                <select className={inputCls + ' cursor-pointer'}>
                  <option>General Enquiry</option>
                  <option>Room Booking</option>
                  <option>Marriage Lawn / Event</option>
                  <option>Feedback</option>
                  <option>Press & Media</option>
                </select>
              </div>
              <div>
                <label className={labelCls}>Message</label>
                <textarea rows={4} placeholder="How can we help you?" className={inputCls + ' resize-none'} />
              </div>
              <button
                type="submit"
                className={`py-4 text-xs tracking-[0.25em] uppercase font-medium transition-all duration-300 ${sent ? 'bg-green-700 text-white' : 'bg-gold-500 text-dark hover:bg-gold-300'}`}
              >
                {sent ? '✓ Message Sent!' : 'Send Message →'}
              </button>
              {sent && (
                <p className="text-gold-400 text-sm text-center border border-gold-500/30 py-2">
                  ✦ We'll reply within 24 hours.
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
