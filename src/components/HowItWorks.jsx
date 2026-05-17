const steps = [
  {
    title: 'Choose your destination',
    description: 'Explore our curated gallery of Indian marvels or search your dream city directly with our smart search.',
  },
  {
    title: 'Set your timeframe',
    description: 'Provide your travel dates—our system will instantly calculate the duration and find the best options.',
  },
  {
    title: 'Access premium rates',
    description: 'We find the best-rated heritage hotels and budget-friendly spaces exactly mapped to your needs.',
  },
  {
    title: 'Confirm with one click',
    description: 'Finalize your booking instantly and receive a direct link to your mobile via SMS.',
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-12 md:py-16 bg-white border-t border-slate-100">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-primary-600 font-bold tracking-wider uppercase text-xs md:text-sm mb-2 block">Process</span>
          <h2 className="text-2xl md:text-3xl font-bold text-slate-800">
            How It Works
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {steps.map((step, i) => (
            <div
              key={i}
              className="flex gap-4 p-6 rounded-2xl border border-orange-100 bg-orange-50/30 hover:bg-orange-50 transition duration-300"
            >
              <span className="flex-shrink-0 w-12 h-12 rounded-full bg-primary-100 text-primary-600 font-bold flex items-center justify-center text-lg">
                {i + 1}
              </span>
              <div>
                <h3 className="font-bold text-lg text-slate-800 mb-1">{step.title}</h3>
                <p className="text-slate-600 leading-relaxed">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
