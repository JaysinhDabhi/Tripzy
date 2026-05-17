import { IconLocation } from './Icons';
import { BEST_PLACES_BY_DESTINATION } from '../data/dummyData';

export default function BestPlacesSection({ destination }) {
  const places = destination ? BEST_PLACES_BY_DESTINATION[destination] : null;
  if (!places || places.length === 0) return null;

  return (
    <div className="mt-8 p-5 rounded-xl border border-slate-200 bg-white shadow-sm">
      <h3 className="flex items-center gap-2 text-lg font-bold text-slate-800 mb-4">
        <IconLocation />
        Best places to visit in {destination}
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {places.map((place, i) => (
          <div key={i} className="rounded-lg overflow-hidden border border-slate-200 bg-slate-50">
            <img
              src={place.image}
              alt={place.name}
              className="w-full h-36 object-cover"
            />
            <div className="p-3">
              <h4 className="font-semibold text-slate-800">{place.name}</h4>
              <p className="text-sm text-slate-600 mt-0.5">{place.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
