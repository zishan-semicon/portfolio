export default function PortfolioWebsite() {
  const projects = [
    {
      title: 'Neural Interface Systems',
      category: 'Research & AI',
      description:
        'Designing elegant AI-driven systems focused on human interaction and intelligent workflows.',
    },
    {
      title: 'Minimal Knowledge Platforms',
      category: 'Product Design',
      description:
        'Building calm, information-dense interfaces inspired by simplicity and precision.',
    },
    {
      title: 'Experimental Computing',
      category: 'Systems',
      description:
        'Exploring computational creativity, automation, and next-generation digital tools.',
    },
  ];

  const publications = [
    {
      title: 'Multimodal Alignment in Large Language Systems',
      venue: 'ICLR (Preprint)',
      year: '2025',
    },
    {
      title: 'Human-Centered AI Interface Design Principles',
      venue: 'CHI Conference',
      year: '2024',
    },
    {
      title: 'Adaptive Cognitive Systems for Intelligent Workflows',
      venue: 'NeurIPS Workshop',
      year: '2024',
    },
  ];

  const patents = [
    {
      title: 'Context-Aware AI Interaction System',
      id: 'US-2025-AXXXXX',
      status: 'Pending',
    },
    {
      title: 'Adaptive Interface Rendering Engine',
      id: 'EP-2024-XXXXX',
      status: 'Granted',
    },
  ];

  const scholar = {
    citations: 1240,
    hIndex: 18,
    link: 'https://scholar.google.com',
  };

  const travel = [
    'Kyoto — quiet architecture and timeless detail.',
    'Copenhagen — design systems embedded into daily life.',
    'Iceland — landscapes that feel algorithmically generated.',
  ];

  const books = [
    'The Beginning of Infinity',
    'The Design of Everyday Things',
    'Thinking, Fast and Slow',
  ];

  return (
    <div className="bg-black text-white min-h-screen font-sans overflow-x-hidden">
      <div className="fixed inset-0 -z-10 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.12),transparent_40%)]" />

      <header className="sticky top-0 z-50 backdrop-blur-2xl bg-black/40 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
          <div>
            <h1 className="text-lg font-medium tracking-tight">Your Name</h1>
            <p className="text-xs text-white/40">Research • AI • Systems</p>
          </div>

          <nav className="hidden md:flex items-center gap-6 text-sm text-white/70">
            <a href="#work" className="hover:text-white transition-colors">Work</a>
            <a href="#research" className="hover:text-white transition-colors">Research</a>
            <a href="#publications" className="hover:text-white transition-colors">Publications</a>
            <a href="#patents" className="hover:text-white transition-colors">Patents</a>
            <a href="#travel" className="hover:text-white transition-colors">Travel</a>
            <a href="#thoughts" className="hover:text-white transition-colors">Thoughts</a>
          </nav>
        </div>
      </header>

      <main>
        <section className="relative max-w-7xl mx-auto px-6 pt-32 pb-32 text-center">
          <div className="absolute inset-0 bg-gradient-to-b from-white/[0.08] to-transparent blur-3xl opacity-60" />

          <div className="relative">
            <p className="uppercase tracking-[0.4em] text-xs text-white/40 mb-8">
              Research Portfolio
            </p>

            <h1 className="text-6xl md:text-8xl font-semibold tracking-tight leading-[0.95] max-w-6xl mx-auto">
              Systems of intelligence.
              <br />
              Designed for humans.
            </h1>

            <p className="mt-10 text-lg md:text-xl text-white/60 max-w-3xl mx-auto leading-relaxed">
              I research and build AI systems, intelligent interfaces, and computational tools focused on clarity, cognition, and usability.
            </p>

            <div className="mt-12 flex justify-center gap-4 flex-wrap">
              <button className="px-7 py-4 rounded-full bg-white text-black font-medium hover:scale-[1.02] transition-transform">
                View Research
              </button>

              <button className="px-7 py-4 rounded-full border border-white/15 bg-white/[0.03] hover:bg-white/[0.08] transition-colors">
                Contact
              </button>
            </div>
          </div>
        </section>

        {/* Scholar */}
        <section className="max-w-7xl mx-auto px-6 pb-24">
          <div className="rounded-[3rem] border border-white/10 bg-white/[0.03] p-10 md:p-14 backdrop-blur-2xl">
            <div className="grid md:grid-cols-3 gap-10">
              <div>
                <p className="text-white/40 text-sm mb-3">Google Scholar</p>
                <h3 className="text-3xl font-semibold">Research Impact</h3>
              </div>

              <div>
                <p className="text-white/40 text-sm mb-3">Citations</p>
                <p className="text-4xl font-semibold">{scholar.citations}</p>
              </div>

              <div>
                <p className="text-white/40 text-sm mb-3">H-Index</p>
                <p className="text-4xl font-semibold">{scholar.hIndex}</p>
              </div>
            </div>

            <div className="mt-8">
              <a href={scholar.link} className="text-white/60 hover:text-white transition-colors">
                View Google Scholar Profile →
              </a>
            </div>
          </div>
        </section>

        {/* Work */}
        <section id="work" className="max-w-7xl mx-auto px-6 py-28 border-t border-white/10">
          <p className="text-sm uppercase tracking-[0.3em] text-white/40 mb-4">Selected Work</p>
          <h2 className="text-5xl font-semibold mb-16">Projects</h2>

          <div className="grid md:grid-cols-3 gap-8">
            {projects.map((p) => (
              <div key={p.title} className="rounded-[2.5rem] border border-white/10 bg-white/[0.03] p-8">
                <p className="text-white/40 text-sm mb-2">{p.category}</p>
                <h3 className="text-2xl font-medium mb-4">{p.title}</h3>
                <p className="text-white/60">{p.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Publications */}
        <section id="publications" className="max-w-7xl mx-auto px-6 py-28 border-t border-white/10">
          <p className="text-sm uppercase tracking-[0.3em] text-white/40 mb-4">Publications</p>
          <h2 className="text-5xl font-semibold mb-16">Research Papers</h2>

          <div className="space-y-6">
            {publications.map((pub) => (
              <div key={pub.title} className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-8">
                <h3 className="text-xl font-medium">{pub.title}</h3>
                <p className="text-white/50 mt-2">{pub.venue} • {pub.year}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Patents */}
        <section id="patents" className="max-w-7xl mx-auto px-6 py-28 border-t border-white/10">
          <p className="text-sm uppercase tracking-[0.3em] text-white/40 mb-4">Patents</p>
          <h2 className="text-5xl font-semibold mb-16">Intellectual Property</h2>

          <div className="grid md:grid-cols-2 gap-8">
            {patents.map((pat) => (
              <div key={pat.id} className="rounded-[2.5rem] border border-white/10 bg-white/[0.03] p-8">
                <h3 className="text-xl font-medium mb-2">{pat.title}</h3>
                <p className="text-white/50">{pat.id}</p>
                <p className="text-white/40 mt-2">Status: {pat.status}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Travel */}
        <section id="travel" className="max-w-7xl mx-auto px-6 py-28 border-t border-white/10">
          <p className="text-sm uppercase tracking-[0.3em] text-white/40 mb-4">Travel</p>
          <h2 className="text-5xl font-semibold mb-16">Perspective</h2>

          <div className="grid md:grid-cols-3 gap-8">
            {travel.map((t) => (
              <div key={t} className="rounded-[2.5rem] border border-white/10 bg-white/[0.03] p-8">
                <p className="text-white/70">{t}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Thoughts */}
        <section id="thoughts" className="max-w-7xl mx-auto px-6 py-28 border-t border-white/10">
          <p className="text-sm uppercase tracking-[0.3em] text-white/40 mb-4">Books</p>
          <h2 className="text-5xl font-semibold mb-16">Ideas</h2>

          <div className="space-y-5">
            {books.map((b) => (
              <div key={b} className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-8">
                <h3 className="text-2xl font-medium">{b}</h3>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 py-10 text-center text-white/40">
        © 2026 Your Name
      </footer>
    </div>
  );
}
<section className="py-16">
  <h2 className="text-2xl font-semibold">Research Profile</h2>

  <div className="mt-6 p-6 border rounded-2xl bg-white/5 backdrop-blur">
    <h3 className="text-xl font-medium">Google Scholar</h3>
    
    <p className="text-gray-400 mt-2">
      Publications, citations, and academic impact across AI systems and machine learning research.
    </p>

    <a
      href="https://scholar.google.com/citations?user=TuYlqLwAAAAJ&hl=en"
      target="_blank"
      rel="noopener noreferrer"
      className="inline-block mt-4 px-4 py-2 rounded-xl bg-black text-white hover:opacity-80"
    >
      View Google Scholar Profile
    </a>
  </div>
</section>