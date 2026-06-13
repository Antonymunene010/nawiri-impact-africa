import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, Landmark, Leaf, Users, Heart } from 'lucide-react';

export default function Home() {
  const metrics = [
    { number: '150,000+', label: 'Lives Impacted', desc: 'Across vulnerable rural communities.' },
    { number: '40+', label: 'Active Projects', desc: 'Sustainable development initiatives.' },
    { number: '100%', label: 'Locally Led', desc: 'Governed and staffed by Kenyans.' }
  ];

  const focusAreas = [
    {
      icon: <Leaf size={32} style={{ color: '#16a34a' }} />,
      iconBg: 'hsla(142, 70%, 35%, 0.1)',
      title: 'Climate Resilience & Livelihoods',
      desc: 'Empowering smallholder farmers with sustainable agricultural techniques to resist climate shock.'
    },
    {
      icon: <Users size={32} style={{ color: '#0284c7' }} />,
      iconBg: 'hsla(200, 97%, 39%, 0.1)',
      title: 'Community Development & Health',
      desc: 'Improving access to clean water, basic hygiene, and community-led healthcare support.'
    },
    {
      icon: <Landmark size={32} style={{ color: '#d97706' }} />,
      iconBg: 'hsla(35, 92%, 43%, 0.1)',
      title: 'Youth & Education Support',
      desc: 'Nurturing the next generation through academic scholarships, vocational training, and mentorship.'
    }
  ];

  return (
    <div className="home-page animate-fade-in">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="container hero-container-grid">
          <div className="hero-content">
            <span className="badge badge-secondary mb-md">A New Chapter of Hope</span>
            <h1 className="hero-title-text">
              Rooted in Kenya, <br />
              <span className="text-accent">Empowering Communities</span>
            </h1>
            <p className="hero-desc-text">
              Nawiri Impact Africa (formerly World Relief Kenya) has transitioned into a fully independent, 
              locally governed organization. We work hand-in-hand with Kenyan families to build sustainable 
              futures.
            </p>
            <div className="hero-actions">
              <Link to="/programmes" className="btn btn-primary">
                <span>Our Programmes</span>
                <ArrowRight size={18} />
              </Link>
              <Link to="/donate" className="btn btn-secondary">
                <Heart size={16} fill="currentColor" />
                <span>Support Our Work</span>
              </Link>
            </div>
          </div>
          <div className="hero-graphics">
            <div className="hero-image-container">
              <img src="/community_hero.png" alt="Kenyan women farming together" className="hero-image" />
              <div className="graphics-badge">
                <ShieldCheck size={20} className="text-secondary" />
                <div>
                  <span className="graphics-badge-title">Locally Governed</span>
                  <span className="graphics-badge-sub">Established & Trustworthy</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Transition Section */}
      <section className="section bg-white">
        <div className="container text-center max-w-700">
          <h2 className="section-title">Our Transition & Rebrand</h2>
          <p className="section-subtitle">
            Establishing a new path built on a solid foundation.
          </p>
          <p className="paragraph mb-lg">
            For over two decades, we operated as World Relief Kenya, bringing critical support and aid to communities. 
            Today, as <strong>Nawiri Impact Africa</strong>, we take a major leap forward as a fully local non-profit. 
            This change ensures that all decisions, projects, and resources are governed by individuals who live and 
            work alongside the communities we serve.
          </p>
          <Link to="/about" className="btn btn-outline">
            Read Our Transition Story
          </Link>
        </div>
      </section>

      {/* Metrics Section */}
      <section className="section bg-sand">
        <div className="container">
          <div className="grid grid-3 metrics-grid">
            {metrics.map((m, idx) => (
              <div key={idx} className="card text-center metric-card">
                <span className="metric-number">{m.number}</span>
                <h3 className="metric-label">{m.label}</h3>
                <p className="metric-desc">{m.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Focus Areas Section */}
      <section className="section bg-white">
        <div className="container">
          <div className="text-center mb-xl">
            <h2 className="section-title">Core Areas of Work</h2>
            <p className="section-subtitle">
              How we work together to rebuild and support communities.
            </p>
          </div>
          <div className="grid grid-3">
            {focusAreas.map((f, idx) => (
              <div key={idx} className="card focus-card">
                <div className="focus-icon-container" style={{ backgroundColor: f.iconBg }}>
                  {f.icon}
                </div>
                <h3 className="focus-card-title">{f.title}</h3>
                <p className="focus-card-desc">{f.desc}</p>
                <Link to="/programmes" className="btn btn-text focus-card-link">
                  <span>Learn details</span>
                  <ArrowRight size={14} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-banner">
        <div className="container cta-container">
          <h2 className="cta-title">Help Us Build a Resilient Future</h2>
          <p className="cta-desc">
            Your support directly helps Kenyan communities build climate-resilient livelihoods and secure a bright future. 
            Every contribution counts.
          </p>
          <div className="cta-actions">
            <Link to="/donate" className="btn btn-secondary btn-lg">
              <Heart size={18} fill="currentColor" />
              <span>Donate Online</span>
            </Link>
            <Link to="/contact" className="btn btn-outline btn-lg text-white-border">
              <span>Partner With Us</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
