import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import LocationAutocomplete from './LocationAutocomplete';
import SafeImage from './SafeImage';
import {
  IconMapPin,
  IconCurrency,
  IconCalendar,
  IconUsers,
  IconStar
} from './Icons';
import { useTripStore } from '../store/useTripStore';
import { bookingWorkflow } from '../agents/antiGravity/workflows/bookingWorkflow';
import { citySearchEngine } from '../agents/antiGravity/engines/citySearchEngine';

const inputBase =
  'w-full pl-12 pr-4 py-3 rounded-xl border border-slate-200 bg-white text-slate-800 transition focus:ring-2 focus:ring-primary-500 focus:border-primary-500';
const inputWrapper = 'relative';

export default function TripPreferenceForm({ initialDestination = '', onBookClick }) {
  const store = useTripStore();
  
  const [localDestination, setLocalDestination] = useState(initialDestination || store.searchQuery);
  const [step, setStep] = useState(1);
  const [fetching, setFetching] = useState(false);
  const [error, setError] = useState('');

  // Local state for form inputs before committing to store
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');

  useEffect(() => {
    if (initialDestination) {
      setLocalDestination(initialDestination);
    }
  }, [initialDestination]);

  const handleStart = (e) => {
    e.preventDefault();
    if (!localDestination?.trim()) {
      setError('Enter a destination to begin.');
      return;
    }
    setError('');
    
    // Attempt to match the destination
    const matches = citySearchEngine.search(localDestination);
    if (matches.length > 0) {
      store.setSelectedDestination(matches[0]);
    } else {
      // Fallback if no exact match, create a mock one for demo
      store.setSelectedDestination({
        id: 'custom',
        name: localDestination,
        state: 'Unknown',
        country: 'Unknown',
        image: '',
        tags: [],
        tourismType: ['City']
      });
    }
    
    setStep(2);
  };

  const getDays = () => {
    if (!dateFrom || !dateTo) return 1;
    const d1 = new Date(dateFrom);
    const d2 = new Date(dateTo);
    const diff = d2.getTime() - d1.getTime();
    const days = Math.ceil(diff / (1000 * 3600 * 24));
    return days > 0 ? days : 1;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!dateFrom || !dateTo) {
      setError('Please select trip dates.');
      return;
    }
    setError('');
    setFetching(true);
    
    const calculatedDays = getDays();
    store.setDays(calculatedDays);
    
    // Trigger the agent workflow
    await bookingWorkflow.processDestinationSelection();
    
    setFetching(false);
  };

  const formatCurrency = (n) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n);

  return (
    <section id="plan-trip" className="py-12 md:py-16 bg-brand-cream relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="mb-10">
           <h2 className="text-3xl font-black text-brand-dark mb-4 drop-shadow-sm">Plan your trip to {localDestination || 'somewhere new'}</h2>
           <p className="text-slate-800 font-bold opacity-70">Capture your preferences and the Agent will handle the logistics.</p>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
          <form onSubmit={step === 1 ? handleStart : handleSubmit} className="divide-y divide-slate-100">
            <div className="p-6 md:p-8 grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <label className="block text-sm font-bold text-brand-dark mb-3">Where to?</label>
                <div className={inputWrapper}>
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-primary-600">
                    <IconMapPin />
                  </span>
                  <LocationAutocomplete
                    value={localDestination}
                    onChange={(v) => { setLocalDestination(v); setStep(1); store.setRecommendedHotels([]); store.setItinerary([]); }}
                    placeholder="Enter destination"
                    inputClassName={inputBase}
                  />
                </div>
              </div>

              {step >= 2 && (
                <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="grid grid-cols-2 gap-6">
                   <div>
                      <label className="block text-sm font-black text-brand-dark mb-3">Dates</label>
                      <div className="flex flex-col gap-2">
                         <input type="date" value={dateFrom} onChange={(e) => setDateFrom(e.target.value)} className={inputBase} required />
                         <input type="date" value={dateTo} onChange={(e) => setDateTo(e.target.value)} min={dateFrom} className={inputBase} required />
                      </div>
                   </div>
                   <div>
                      <label className="block text-sm font-black text-brand-dark mb-3">Travelers</label>
                      <div className={inputWrapper}>
                        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                          <IconUsers />
                        </span>
                        <input type="number" min="1" value={store.guests} onChange={(e) => store.setGuests(parseInt(e.target.value) || 1)} className={inputBase} required />
                      </div>
                   </div>
                </motion.div>
              )}
            </div>
            
            {step >= 2 && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-6 md:p-8 bg-slate-50/50 flex flex-col md:flex-row gap-8 items-end">
                <div className="w-full md:w-1/3">
                  <label className="block text-sm font-bold text-brand-dark mb-3">Total Budget (₹)</label>
                  <div className={inputWrapper}>
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                      <IconCurrency />
                    </span>
                    <input type="number" min="0" step="1000" value={store.budget} onChange={(e) => store.setBudget(parseInt(e.target.value) || 0)} placeholder="e.g. 50000" className={inputBase} />
                  </div>
                </div>

                <div className="flex-1 flex flex-wrap gap-6 items-center">
                   <p className="text-sm font-bold text-primary-600">The Anti Gravity Agent will optimize your budget.</p>
                </div>

                <button
                  type="submit"
                  disabled={fetching}
                  className="w-full md:w-auto bg-brand-dark text-white px-10 py-3.5 rounded-full font-black text-lg hover:bg-slate-800 transition shadow-lg disabled:opacity-50"
                >
                  {fetching ? "Agent Thinking..." : "Let Agent Plan"}
                </button>
              </motion.div>
            )}

            {step === 1 && (
               <div className="p-6 text-right">
                  <button onClick={handleStart} className="bg-brand-dark text-white px-8 py-3 rounded-full font-black hover:bg-slate-800 transition">
                    Continue
                  </button>
               </div>
            )}
          </form>
          {error && <div className="p-4 bg-red-50 text-red-700 text-sm font-bold text-center border-t border-red-100">{error}</div>}
        </div>

        {store.recommendedHotels.length > 0 && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mt-16">
            <div className="flex items-center justify-between mb-8">
               <h3 className="text-2xl font-black text-brand-dark">Agent Recommended Stays</h3>
               <span className="text-sm font-bold text-green-600 bg-green-50 px-3 py-1 rounded-full border border-green-200">
                 {store.recommendedHotels.length} options within your ₹{store.budget} budget
               </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {store.recommendedHotels.map((hotel, idx) => (
                    <motion.div 
                      key={idx} 
                      initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: idx * 0.1 }}
                      className="bg-white rounded-xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-md transition group flex flex-col relative"
                    >
                        {idx === 0 && (
                          <div className="absolute top-0 left-0 w-full bg-primary-500 text-white text-xs font-bold text-center py-1 z-10">
                            ★ TOP AGENT PICK
                          </div>
                        )}
                        <div className="relative h-48 overflow-hidden">
                           <SafeImage 
                             src={hotel.image} 
                             alt={hotel.name} 
                             className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
                             fallbackIcon={<span className="text-4xl text-slate-300">🏨</span>}
                           />
                           <div className="absolute top-2 right-2 bg-white/90 backdrop-blur px-2 py-1 rounded text-xs font-black text-brand-dark flex items-center gap-1 shadow-sm mt-4">
                              <IconStar className="w-3 h-3 text-brand-yellow fill-brand-yellow"/> {hotel.rating}
                           </div>
                        </div>
                        <div className="p-5 flex-1 flex flex-col">
                            <h4 className="font-black text-lg text-brand-dark mb-1 leading-tight group-hover:text-primary-600 transition-colors uppercase tracking-tight">{hotel.name}</h4>
                            <p className="text-xs text-green-600 font-semibold italic mb-2">{hotel.matchReason}</p>
                            
                            <div className="mt-auto pt-4 border-t border-slate-100 flex justify-between items-end">
                                <div>
                                   <p className="text-[10px] font-black uppercase text-slate-400 tracking-wider">Per Night</p>
                                   <p className="text-xl font-black text-brand-dark">{formatCurrency(hotel.pricePerNight)}</p>
                                </div>
                                <button
                                   onClick={() => {
                                     store.setSelectedHotel(hotel);
                                     onBookClick({
                                       hotel: hotel.name,
                                       total: hotel.pricePerNight * store.days,
                                       dateFrom,
                                       dateTo
                                     });
                                   }}
                                   className="bg-brand-dark text-white px-5 py-2 rounded-full font-bold text-xs hover:bg-slate-800 transition"
                                >
                                   Book Now
                                </button>
                            </div>
                            <p className="text-[10px] text-slate-400 mt-2 font-bold italic">Total for {store.days} nights: {formatCurrency(hotel.pricePerNight * store.days)}</p>
                        </div>
                    </motion.div>
                ))}
            </div>

            {store.itinerary.length > 0 && (
              <div className="mt-16">
                 <h3 className="text-2xl font-black text-brand-dark mb-8">Your Dynamic AI Itinerary</h3>
                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                   {store.itinerary.map((day, i) => (
                     <div key={i} className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
                       <h4 className="font-black text-lg text-brand-dark mb-4">Day {day.dayNumber}</h4>
                       <div className="space-y-4">
                         {day.activities.map((activity, j) => (
                           <div key={j} className="flex gap-3">
                             <div className="text-xs font-bold text-primary-600 w-12 pt-1">{activity.time}</div>
                             <div>
                               <p className="text-sm font-bold text-brand-dark">{activity.title}</p>
                               <p className="text-xs text-slate-500">{activity.description}</p>
                             </div>
                           </div>
                         ))}
                       </div>
                     </div>
                   ))}
                 </div>
              </div>
            )}
            
            {store.destinationImages.length > 0 && (
              <div className="mt-16">
                 <h3 className="text-2xl font-black text-brand-dark mb-8">Destination Gallery</h3>
                 <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                   {store.destinationImages.map((img, i) => (
                     <div key={i} className="relative aspect-square rounded-2xl overflow-hidden group shadow-sm">
                       <SafeImage 
                          src={img} 
                          alt="Destination" 
                          className="w-full h-full object-cover group-hover:scale-110 transition duration-700" 
                          fallbackIcon={<span className="text-3xl text-slate-300">📸</span>}
                       />
                     </div>
                   ))}
                 </div>
              </div>
            )}
          </motion.div>
        )}
      </div>
    </section>
  );
}
