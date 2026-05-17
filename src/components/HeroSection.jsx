import { useState } from 'react';
import LocationAutocomplete from './LocationAutocomplete';
import { IconMapPin } from './Icons';

const HERO_IMAGES = [
  'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=1600&h=800&q=80',
  'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1600&h=800&q=80',
  'https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1600&h=800&q=80'
];

const CATEGORIES = [
  { icon: '🏨', label: 'Hotels' },
  { icon: '🏛', label: 'Things to Do' },
  { icon: '🍴', label: 'Restaurants' },
  { icon: '✈️', label: 'Flights' },
  { icon: '🌴', label: 'Holiday Homes' }
];

export default function HeroSection({ onStartPlanning, initialDestination }) {
  const [destination, setDestination] = useState(initialDestination || '');

  const handleSubmit = (e) => {
    e.preventDefault();
    onStartPlanning?.(destination);
  };

  return (
    <section id="hero" className="bg-brand-cream relative pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 md:pt-16 text-center">
        <h1 className="text-4xl md:text-6xl font-black text-brand-dark mb-10 tracking-tight">
          Where to?
        </h1>

        <div className="flex flex-wrap justify-center gap-4 md:gap-8 mb-10">
          {CATEGORIES.map((cat, i) => (
            <button
              key={i}
              className="flex items-center gap-2 px-4 py-2 rounded-full border border-slate-200 bg-white hover:border-brand-dark transition shadow-sm group"
            >
              <span className="text-xl">{cat.icon}</span>
              <span className="text-sm font-bold text-slate-700 group-hover:text-brand-dark">{cat.label}</span>
            </button>
          ))}
        </div>

        <div className="relative max-w-2xl mx-auto mb-20 group">
          <form onSubmit={handleSubmit} className="relative z-10 flex flex-col md:flex-row gap-2">
            <div className="relative flex-1">
              <span className="absolute left-6 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400 group-focus-within:text-primary-500 transition-colors">
                <IconMapPin className="w-5 h-5"/>
              </span>
              <LocationAutocomplete
                value={destination}
                onChange={setDestination}
                placeholder="Places to go, things to do, hotels..."
                inputClassName="w-full pl-14 pr-32 py-5 rounded-full border-2 border-slate-200 bg-white text-slate-800 placeholder-slate-500 focus:border-primary-500 focus:ring-4 focus:ring-primary-100 shadow-xl transition-all text-lg font-medium"
              />
              <div className="absolute right-4 top-1/2 -translate-y-1/2 hidden md:block">
                 <button
                  type="submit"
                  className="bg-primary-500 text-brand-dark px-8 py-3 rounded-full font-black hover:bg-primary-400 transition transform active:scale-95 shadow-lg"
                >
                  Search
                </button>
              </div>
            </div>
            <button
              type="submit"
              className="md:hidden w-full bg-primary-500 text-brand-dark py-4 rounded-full font-black text-lg shadow-lg"
            >
              Search
            </button>
          </form>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
            <div className="bg-[#E7F3EF] rounded-3xl p-8 relative overflow-hidden group cursor-pointer transition-transform hover:-translate-y-1 shadow-sm">
              <div className="relative z-10 max-w-[200px]">
                <h3 className="text-2xl font-black text-brand-dark mb-2">Plan your next adventure</h3>
                <p className="text-sm text-brand-dark font-semibold opacity-80">Explore hand-picked recommendations for your trip.</p>
              </div>
              <div className="absolute top-0 right-0 w-48 h-48 bg-primary-500/20 rounded-full -translate-y-1/2 translate-x-1/4" />
           </div>
           
           <div className="col-span-1 md:col-span-2 relative h-56 rounded-3xl overflow-hidden group cursor-pointer shadow-sm">
              <img src={HERO_IMAGES[0]} alt="Gateway to India" className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition duration-1000" />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/75 transition-colors duration-300" />
              <div className="relative h-full flex flex-col justify-center px-10 text-white">
                <span className="text-xs font-black tracking-widest uppercase mb-2 text-white/80">Trending Destinations</span>
                <h3 className="text-3xl font-black mb-4 drop-shadow-lg">India's Cultural Heartland</h3>
                <button className="w-fit bg-primary-500 text-brand-dark px-6 py-2 rounded-full font-black text-sm hover:bg-white transition shadow-lg">
                  Explore Jaipur
                </button>
              </div>
           </div>
        </div>
      </div>
    </section>
  );
}
