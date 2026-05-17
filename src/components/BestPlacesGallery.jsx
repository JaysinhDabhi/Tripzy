const GALLERY_PLACES = [
  {
    name: 'Jaipur',
    image: 'https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=600&h=600&q=80',
    description: 'The Pink City'
  },
  {
    name: 'Goa',
    image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e452?auto=format&fit=crop&w=600&h=600&q=80',
    description: 'Tropical Beach Paradise'
  },
  {
    name: 'Kerala',
    image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0bf437?auto=format&fit=crop&w=600&h=600&q=80',
    description: 'God\'s Own Country'
  },
  {
    name: 'Manali',
    image: 'https://images.unsplash.com/photo-1605649487212-4d4ce7c688de?auto=format&fit=crop&w=600&h=600&q=80',
    description: 'Snow-capped Mountains'
  },
  {
    name: 'Agra',
    image: 'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=600&h=600&q=80',
    description: 'Symbol of Love'
  },
  {
    name: 'Varanasi',
    image: 'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=600&h=600&q=80',
    description: 'Spiritual Capital'
  }
];

export default function BestPlacesGallery({ onSelectPlace }) {
  return (
    <section className="py-12 md:py-16 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-8 md:mb-10">
           <div>
             <span className="text-primary-600 font-bold tracking-wider uppercase text-xs md:text-sm mb-2 block">Inspiration</span>
             <h2 className="text-2xl md:text-3xl font-bold text-slate-800">
               Discover Popular Destinations
             </h2>
           </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 md:gap-6">
          {GALLERY_PLACES.map((place, i) => (
            <div
              key={i}
              onClick={() => onSelectPlace(place.name)}
              className="group relative rounded-xl md:rounded-2xl overflow-hidden cursor-pointer aspect-square shadow-sm hover:shadow-xl transition duration-500"
            >
              <img
                src={place.image}
                alt={place.name}
                className="w-full h-full object-cover transform group-hover:scale-110 transition duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/10 to-transparent opacity-60 group-hover:opacity-80 transition duration-300" />
              
              <div className="absolute bottom-0 left-0 w-full p-4 md:p-6 text-white transform translate-y-2 group-hover:translate-y-0 transition duration-300">
                <h3 className="text-xl md:text-2xl font-bold mb-1">{place.name}</h3>
                <p className="text-xs md:text-sm text-slate-200 opacity-0 group-hover:opacity-100 transition duration-300 delay-100">
                  {place.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
