import SafeImage from './SafeImage';

const TRENDING = [
  { 
    name: 'Jaipur', 
    count: '2,450 properties', 
    image: 'https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=400&h=500&q=80' 
  },
  { 
    name: 'Goa', 
    count: '1,820 properties', 
    image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e452?auto=format&fit=crop&w=400&h=500&q=80' 
  },
  { 
    name: 'Kerala', 
    count: '3,100 properties', 
    image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0bf437?auto=format&fit=crop&w=400&h=500&q=80' 
  },
  { 
    name: 'Udaipur', 
    count: '950 properties', 
    image: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=400&h=500&q=80' 
  }
];

const CHOICE_HOTELS = [
  {
    name: 'The Taj Mahal Palace',
    location: 'Mumbai',
    rating: 5.0,
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&h=400&q=80'
  },
  {
    name: 'Oberoi Amarvilas',
    location: 'Agra',
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=600&h=400&q=80'
  }
];

export default function TrendingSection({ onSelect }) {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <h2 className="text-3xl font-black text-brand-dark mb-4">Trending destinations</h2>
          <p className="text-slate-600 font-medium">Most loved places by travelers this month in India.</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-24">
          {TRENDING.map((dest, i) => (
            <div 
              key={i} 
              onClick={() => onSelect(dest.name)}
              className="relative aspect-[3/4] rounded-2xl overflow-hidden cursor-pointer group shadow-sm hover:shadow-xl transition-all"
            >
              <SafeImage 
                 src={dest.image} 
                 alt={dest.name} 
                 className="w-full h-full object-cover group-hover:scale-110 transition duration-700" 
                 fallbackIcon={<span className="text-4xl">📍</span>}
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/75 transition-colors duration-300" />
              <div className="absolute bottom-0 left-0 p-6 text-white w-full">
                 <h3 className="text-2xl font-black mb-1 drop-shadow-md">{dest.name}</h3>
                 <p className="text-sm font-black text-white/90 drop-shadow-sm">{dest.count}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-[#FAF1ED] rounded-3xl p-10 md:p-16 flex flex-col md:flex-row items-center gap-12">
           <div className="flex-1">
              <div className="flex items-center gap-2 mb-4">
                 <span className="bg-brand-dark text-primary-500 px-3 py-1 rounded-full text-xs font-black italic">Travelers' Choice</span>
                 <span className="text-xs font-bold text-slate-950 uppercase tracking-widest">Best of the Best</span>
              </div>
              <h2 className="text-4xl font-black text-brand-dark mb-6 leading-tight">Hand-picked stays for a perfect cultural getaway.</h2>
              <p className="text-lg text-slate-800 font-bold mb-8">We've verified thousands of reviews to bring you the top rated heritage stays in India.</p>
              <button className="bg-brand-dark text-white px-8 py-3.5 rounded-full font-black hover:bg-slate-800 transition">
                 See All Winners
              </button>
           </div>
           <div className="w-full md:w-1/2 grid grid-cols-1 gap-4">
              {CHOICE_HOTELS.map((hotel, i) => (
                <div key={i} className="bg-white p-4 rounded-2xl flex gap-4 shadow-sm hover:shadow-md transition cursor-pointer group">
                   <div className="w-24 h-24 rounded-xl overflow-hidden shrink-0">
                      <SafeImage src={hotel.image} alt={hotel.name} className="w-full h-full object-cover group-hover:scale-110 transition duration-500" />
                   </div>
                   <div className="flex flex-col justify-center">
                      <h4 className="font-black text-brand-dark leading-tight">{hotel.name}</h4>
                      <p className="text-xs font-bold text-slate-400 mt-1">{hotel.location}</p>
                      <div className="flex items-center gap-1 mt-2">
                         {[...Array(5)].map((_, j) => (
                           <div key={j} className={`w-2 h-2 rounded-full ${j < Math.floor(hotel.rating) ? 'bg-primary-500' : 'bg-slate-200'}`} />
                         ))}
                      </div>
                   </div>
                </div>
              ))}
           </div>
        </div>
      </div>
    </section>
  );
}
