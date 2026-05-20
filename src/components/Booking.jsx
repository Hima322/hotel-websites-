import { useState } from 'react';

export default function Booking() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    firstName: '', lastName: '', email: '', phone: '',
    checkin: '', checkout: '', roomType: '', guests: '2',
    purpose: 'stay', requests: '',
  });

  const today = new Date().toISOString().split('T')[0];

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 7000);
  };

  const labelCls = "block text-[10px] tracking-[0.2em] uppercase text-gold-400/80 mb-1.5";
  const inputCls = "w-full bg-cream/5 border border-gold-500/20 text-cream text-sm px-4 py-3 placeholder:text-cream/25 transition-colors";

  return (
    <section id="booking" className="py-24 px-6 lg:px-16 bg-dark relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute top-0 right-0 w-72 h-72 border border-gold-500/5 rounded-full translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 left-0 w-48 h-48 border border-gold-500/5 rounded-full -translate-x-1/2 translate-y-1/2" />

      <div className="max-w-4xl mx-auto relative z-10">
        <div className="text-center mb-12">
          <p className="text-xs tracking-[0.3em] text-gold-400 uppercase mb-3">Reservations</p>
          <h2 className="font-display text-4xl lg:text-5xl font-light">
            Book Your <span className="text-gold-400 italic">Stay</span>
          </h2>
          <div className="w-14 h-px bg-gold-500 mx-auto my-5" />
          <p className="text-cream/50 text-sm">Our team will confirm your booking within 2 hours.</p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-dark-2 border border-gold-500/20 p-8 lg:p-12"
        >
          <div className="grid sm:grid-cols-2 gap-5">
            {/* Name */}
            <div>
              <label className={labelCls}>First Name *</label>
              <input name="firstName" type="text" required placeholder="Rahul" className={inputCls} value={form.firstName} onChange={handleChange} />
            </div>
            <div>
              <label className={labelCls}>Last Name *</label>
              <input name="lastName" type="text" required placeholder="Sharma" className={inputCls} value={form.lastName} onChange={handleChange} />
            </div>
            {/* Contact */}
            <div>
              <label className={labelCls}>Email *</label>
              <input name="email" type="email" required placeholder="your@email.com" className={inputCls} value={form.email} onChange={handleChange} />
            </div>
            <div>
              <label className={labelCls}>Phone *</label>
              <input name="phone" type="tel" required placeholder="+91 98765 43210" className={inputCls} value={form.phone} onChange={handleChange} />
            </div>
            {/* Dates */}
            <div>
              <label className={labelCls}>Check-In Date *</label>
              <input name="checkin" type="date" required min={today} className={inputCls} value={form.checkin} onChange={handleChange} />
            </div>
            <div>
              <label className={labelCls}>Check-Out Date *</label>
              <input name="checkout" type="date" required min={today} className={inputCls} value={form.checkout} onChange={handleChange} />
            </div>
            {/* Room & Purpose */}
            <div>
              <label className={labelCls}>Room Type *</label>
              <select name="roomType" required className={inputCls + ' cursor-pointer'} value={form.roomType} onChange={handleChange}>
                <option value="">Select a Room</option>
                <option>Deluxe Room — ₹2,800/night</option>
                <option>Executive Suite — ₹3,500/night</option>
                <option>Royal Suite — ₹4,500/night</option>
              </select>
            </div>
            <div>
              <label className={labelCls}>Booking Purpose</label>
              <select name="purpose" className={inputCls + ' cursor-pointer'} value={form.purpose} onChange={handleChange}>
                <option value="stay">Hotel Stay</option>
                <option value="wedding">Wedding / Reception</option>
                <option value="event">Event / Function</option>
                <option value="corporate">Corporate / Business</option>
              </select>
            </div>
            {/* Guests */}
            <div>
              <label className={labelCls}>Number of Guests</label>
              <select name="guests" className={inputCls + ' cursor-pointer'} value={form.guests} onChange={handleChange}>
                {['1','2','3','4','5+','50+','100+','200+','500+'].map(g => (
                  <option key={g}>{g} {parseInt(g) > 10 ? 'guests (event)' : 'guest(s)'}</option>
                ))}
              </select>
            </div>
            {/* Requests */}
            <div className="sm:col-span-2">
              <label className={labelCls}>Special Requests</label>
              <textarea
                name="requests"
                rows={3}
                placeholder="Any special requirements, dietary needs, event details..."
                className={inputCls + ' resize-none'}
                value={form.requests}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="mt-8 text-center">
            <button
              type="submit"
              className={`px-12 py-4 text-xs tracking-[0.25em] uppercase font-medium transition-all duration-300 hover:-translate-y-1 ${submitted ? 'bg-green-700 text-white' : 'bg-gold-500 text-dark hover:bg-gold-300'}`}
            >
              {submitted ? '✓ Reservation Sent' : 'Confirm Reservation →'}
            </button>
            {submitted && (
              <p className="mt-4 text-gold-400 text-sm border border-gold-500/30 py-3 px-6">
                ✦ Thank you! Our team will contact you within 2 hours to confirm your booking.
              </p>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}
