import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';

export default function Navbar({ onPlanNow }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { isLoggedIn, user, logout } = useAuth();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    setMobileOpen(false);
  };

  return (
    <nav className={`sticky top-0 z-[60] transition-all duration-300 ${
      scrolled ? 'bg-white shadow-md py-2' : 'bg-brand-cream/90 backdrop-blur-md py-4'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-8">
            <a
              href="#"
              onClick={(e) => { e.preventDefault(); scrollTo('hero'); }}
              className="flex items-center gap-2 group"
            >
              <div className="w-8 h-8 bg-brand-dark rounded-full flex items-center justify-center text-white font-black italic text-xl group-hover:bg-primary-500 group-hover:text-brand-dark transition-colors shadow-sm">
                T
              </div>
              <span className="text-2xl font-black text-brand-dark tracking-tighter drop-shadow-sm">
                tripzy
              </span>
            </a>

            <div className="hidden md:flex items-center gap-6">
              <button
                onClick={() => scrollTo('hero')}
                className="text-slate-700 hover:text-brand-dark font-bold text-sm transition"
              >
                Discover
              </button>
              <button
                onClick={() => scrollTo('plan-trip')}
                className="text-slate-700 hover:text-brand-dark font-bold text-sm transition"
              >
                Trips
              </button>
              <button
                onClick={() => scrollTo('contributors')}
                className="text-primary-600 hover:text-primary-700 font-bold text-sm transition"
              >
                Contribution
              </button>
              <button
                className="text-slate-700 hover:text-brand-dark font-bold text-sm transition"
              >
                Review
              </button>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden md:block">
              {isLoggedIn ? (
                <div className="flex items-center gap-4">
                  <span className="font-semibold text-slate-700">Hi, {user?.name || 'User'}</span>
                  <button
                    onClick={logout}
                    className="bg-slate-200 text-slate-700 px-6 py-2.5 rounded-full font-bold text-sm hover:bg-slate-300 transition shadow-sm"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <button
                  onClick={onPlanNow}
                  className="bg-brand-dark text-white px-6 py-2.5 rounded-full font-bold text-sm hover:bg-slate-800 transition shadow-sm"
                >
                  Sign In
                </button>
              )}
            </div>
            
            <button
              className="md:hidden p-2 rounded-lg text-brand-dark hover:bg-brand-cream"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {mobileOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="md:hidden py-4 border-t border-slate-200 mt-4 flex flex-col gap-4">
            <button onClick={() => scrollTo('hero')} className="text-left py-2 text-slate-700 font-bold">Discover</button>
            <button onClick={() => scrollTo('plan-trip')} className="text-left py-2 text-slate-700 font-bold">Trips</button>
            <button onClick={() => scrollTo('contributors')} className="text-left py-2 text-primary-600 font-bold">Contribution</button>
            <button className="text-left py-2 text-slate-700 font-bold">Review</button>
            
            {isLoggedIn ? (
              <>
                <span className="py-2 text-slate-700 font-bold">Hi, {user?.name || 'User'}</span>
                <button
                  onClick={() => { logout(); setMobileOpen(false); }}
                  className="mt-2 bg-slate-200 text-slate-700 px-4 py-3 rounded-full font-bold text-center"
                >
                  Logout
                </button>
              </>
            ) : (
              <button
                onClick={() => { onPlanNow?.(); setMobileOpen(false); }}
                className="mt-2 bg-brand-dark text-white px-4 py-3 rounded-full font-bold text-center"
              >
                Sign In
              </button>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}
