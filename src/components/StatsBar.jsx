import { STATS } from '../data/hotelData';

export default function StatsBar() {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 bg-dark-2 border-y border-gold-500/20">
      {STATS.map((s, i) => (
        <div
          key={i}
          className={`py-8 px-6 text-center ${i < STATS.length - 1 ? 'border-r border-gold-500/20' : ''} lg:border-r last:border-r-0`}
        >
          <div className="font-display text-4xl font-semibold text-gold-400">{s.num}</div>
          <div className="text-xs tracking-widest text-cream/50 mt-1 uppercase">{s.label}</div>
        </div>
      ))}
    </div>
  );
}
