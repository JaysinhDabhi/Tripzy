const CONTRIBUTORS = [
  {
    id: 'kevel',
    name: 'Kevel Patel',
    username: 'kevelpatel',
    role: 'Web Developer',
    badge: 'Lead Contributor',
    location: 'Gujarat, India',
    bio: 'Lead web developer driving the core architecture and feature development of the Tripzy platform with a focus on clean, scalable code.',
    image: 'https://ui-avatars.com/api/?name=Kevel+Patel&background=1a1a2e&color=fff&size=400&bold=true',
    github: '#',
    repos: null,
    followers: null,
    contributions: [
      'Project Architecture',
      'Frontend Development',
      'API Integration',
      'Component Implementation',
      'Code Review'
    ],
    featured: true,
  },
  {
    id: 'jaysinh',
    name: 'Jaysinh Dabhi',
    username: 'JaysinhDabhi',
    role: 'Sr. Front End Developer & UI/UX Designer',
    badge: '2nd Lead',
    location: 'Gandhinagar, Gujarat',
    bio: 'Front-End Developer & UI/UX Designer passionate about building high-performance user interfaces. Architected the Anti Gravity Agent system.',
    image: 'https://avatars.githubusercontent.com/u/87559228?v=4',
    github: 'https://github.com/JaysinhDabhi',
    repos: 22,
    followers: 5,
    contributions: [
      'Anti Gravity Agent Architecture',
      'UI/UX Design System',
      'Framer Motion Animations',
      'Component Library',
    ],
    featured: false,
  },
  {
    id: 'priyanshu',
    name: 'Priyanshu Patel',
    username: 'priyanshu-patel',
    role: 'Web Developer',
    badge: 'Contributor',
    location: 'Gujarat, India',
    bio: 'Creative web developer dedicated to crafting modern web solutions with a focus on user experience.',
    image: 'https://ui-avatars.com/api/?name=Priyanshu+Patel&background=1a1a2e&color=fff&size=400&bold=true',
    github: '#',
    repos: null,
    followers: null,
    contributions: [
      'Frontend Development',
      'Data Layer Integration',
      'Testing & QA',
    ],
    featured: false,
  }
];

const GithubIcon = () => (
  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
    <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
  </svg>
);

export default function ContributorsSection() {
  const featured = CONTRIBUTORS.find(c => c.featured);
  const others = CONTRIBUTORS.filter(c => !c.featured);

  return (
    <section id="contributors" className="py-20 bg-white border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header — same style as TrendingSection */}
        <div className="mb-12">
          <h2 className="text-3xl font-black text-brand-dark mb-2">Project Contributors</h2>
          <p className="text-slate-600 font-medium">The team behind Tripzy — AI-Assisted Smart Travel Planning Platform.</p>
        </div>

        {/* Featured contributor — Jaysinh Dabhi */}
        <div className="bg-brand-cream rounded-3xl p-8 md:p-12 flex flex-col md:flex-row items-start gap-8 md:gap-12 mb-8">
          {/* Avatar */}
          <div className="shrink-0">
            <div className="w-28 h-28 md:w-36 md:h-36 rounded-2xl overflow-hidden shadow-sm border border-slate-200">
              <img
                src={featured.image}
                alt={featured.name}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Info */}
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-1">
              <h3 className="text-2xl font-black text-brand-dark">{featured.name}</h3>
              <span className="bg-brand-dark text-primary-500 px-3 py-0.5 rounded-full text-xs font-black italic">{featured.badge}</span>
            </div>
            <p className="text-sm font-bold text-slate-500 mb-1">{featured.role}</p>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">{featured.location}</p>
            <p className="text-slate-700 font-medium mb-6 leading-relaxed max-w-xl">{featured.bio}</p>

            {/* Contributions */}
            <div className="mb-6">
              <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest mb-2">Contributions on this project</p>
              <div className="flex flex-wrap gap-2">
                {featured.contributions.map((c, i) => (
                  <span key={i} className="px-3 py-1 bg-white border border-slate-200 rounded-full text-xs font-bold text-slate-600">
                    {c}
                  </span>
                ))}
              </div>
            </div>

            {featured.github !== '#' ? (
              <a
                href={featured.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-brand-dark text-white px-6 py-2.5 rounded-full font-black text-sm hover:bg-slate-800 transition shadow-sm"
              >
                <GithubIcon />
                View GitHub Profile
              </a>
            ) : (
              <span className="inline-flex items-center gap-2 bg-slate-100 text-slate-400 px-6 py-2.5 rounded-full font-black text-sm cursor-not-allowed border border-slate-200">
                <GithubIcon />
                Profile Unavailable
              </span>
            )}
          </div>
        </div>

        {/* Other contributors — same card style as hotel cards in TripPreferenceForm */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {others.map(contributor => (
            <div key={contributor.id} className="bg-white rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition flex gap-5 p-5">
              <div className="w-20 h-20 rounded-xl overflow-hidden shrink-0 border border-slate-100">
                <img
                  src={contributor.image}
                  alt={contributor.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex flex-col justify-between flex-1">
                <div>
                  <div className="flex items-center gap-2 mb-0.5">
                    <h4 className="font-black text-brand-dark">{contributor.name}</h4>
                    <span className="bg-slate-100 text-slate-500 px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider">{contributor.badge}</span>
                  </div>
                  <p className="text-xs font-bold text-slate-400 mb-2">{contributor.role} &nbsp;·&nbsp; {contributor.location}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {contributor.contributions.map((c, i) => (
                      <span key={i} className="px-2 py-0.5 bg-slate-50 border border-slate-100 rounded-full text-[10px] font-bold text-slate-500">
                        {c}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="mt-3">
                  {contributor.github !== '#' ? (
                    <a
                      href={contributor.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-brand-dark font-bold text-xs hover:underline"
                    >
                      <GithubIcon /> View Profile
                    </a>
                  ) : (
                    <span className="text-xs text-slate-300 font-bold">Profile unavailable</span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
