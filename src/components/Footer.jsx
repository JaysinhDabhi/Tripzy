export default function Footer() {
  return (
    <footer className="bg-brand-cream border-t border-slate-200 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-brand-dark rounded-full flex items-center justify-center text-primary-500 font-black italic text-xs">T</div>
            <span className="text-xl font-bold text-brand-dark">tripzy</span>
          </div>
          <p className="text-slate-600 text-sm font-bold text-center md:text-right max-w-md">
            Your premium gateway to discovering the soul of India. Hand-picked heritage stays and cultural experiences.
          </p>
        </div>
        <div className="mt-8 pt-8 border-t border-slate-200 text-center text-slate-500 text-xs font-bold tracking-widest uppercase">
          © {new Date().getFullYear()} Tripzy Travel India. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}
