import { useState } from 'react';
import { Target, Compass, Heart, Shield, Landmark, X } from 'lucide-react';

export default function About() {
  const [selectedMember, setSelectedMember] = useState(null);

  const values = [
    { icon: <Heart className="text-secondary" size={24} />, name: 'Compassion', desc: 'Serving vulnerable groups with dignity, respect, and deep care.' },
    { icon: <Shield className="text-secondary" size={24} />, name: 'Integrity', desc: 'Maintaining transparency and absolute accountability to donors and communities.' },
    { icon: <Landmark className="text-secondary" size={24} />, name: 'Local Ownership', desc: 'Enabling local leadership to guide projects, ensuring lasting sustainability.' }
  ];

  const team = [
    {
      name: 'Dr. Elizabeth Ndunge',
      role: 'Executive Director',
      bio: 'Dr. Elizabeth has over 20 years of experience in community development and public health across East Africa. She previously served as the Country Director for World Relief Kenya and is leading the transition to Nawiri Impact Africa.'
    },
    {
      name: 'Samuel Kiprop',
      role: 'Director of Programmes',
      bio: 'Samuel leads our field operations and climate resilience programs. With a background in agricultural science and dryland farming, he designs practical interventions that help smallholder farmers adapt to shifting weather patterns.'
    },
    {
      name: 'Grace Wanjiku',
      role: 'Head of Finance & Operations',
      bio: 'Grace oversees the financial compliance and reporting standards of Nawiri Impact Africa. She ensures all funds are utilized transparently and according to international donor compliance standards.'
    }
  ];

  return (
    <div className="about-page animate-fade-in">
      {/* Header Banner */}
      <section className="page-header">
        <div className="container">
          <h1>About Us</h1>
          <p className="page-header-desc">
            Our journey from a national office to a locally led, independent development force in Kenya.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section bg-white">
        <div className="container">
          <div className="grid grid-2">
            <div className="card core-card">
              <div className="core-header">
                <Target className="text-primary" size={32} />
                <h2>Our Mission</h2>
              </div>
              <p className="paragraph mt-md">
                To stand alongside vulnerable communities, building their resilience and unlocking their potential 
                through sustainable, locally led development initiatives.
              </p>
            </div>
            <div className="card core-card">
              <div className="core-header">
                <Compass className="text-primary" size={32} />
                <h2>Our Vision</h2>
              </div>
              <p className="paragraph mt-md">
                A thriving Kenya where every family achieves food security, climate resilience, and economic independence, 
                guided by local leadership.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Transition Story */}
      <section className="section bg-sand">
        <div className="container max-w-700">
          <h2 className="text-center section-title">A Strong Foundation, A Local Vision</h2>
          <p className="section-subtitle text-center">Rooted in history, adapted for the future</p>
          <div className="paragraph-stack">
            <p className="paragraph mb-md">
              For 25 years, we operated as the country office of World Relief in Kenya. During this time, 
              we built structures, established relationships with local administrations, and gained deep expertise 
              in climate-smart agriculture, community healthcare, and saving groups.
            </p>
            <p className="paragraph mb-md">
              In 2026, we initiated a strategic transition to become a fully independent, locally registered 
              Kenyan organization—Nawiri Impact Africa. This allows us to be more agile, design programs 
              specific to the local context, and ensure that local leadership steers the development agenda.
            </p>
            <p className="paragraph">
              Nawiri is a Swahili word meaning "to thrive" or "to grow healthy." It captures our ultimate goal 
              for the families we serve—moving beyond temporary aid into long-term abundance.
            </p>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="section bg-white">
        <div className="container">
          <div className="text-center mb-xl">
            <h2 className="section-title">Our Core Values</h2>
            <p className="section-subtitle">The beliefs that guide our actions</p>
          </div>
          <div className="grid grid-3">
            {values.map((v, idx) => (
              <div key={idx} className="card value-card text-center">
                <div className="value-icon-container flex-center">
                  {v.icon}
                </div>
                <h3 className="value-name">{v.name}</h3>
                <p className="value-desc">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Directory */}
      <section className="section bg-sand">
        <div className="container">
          <div className="text-center mb-xl">
            <h2 className="section-title">Leadership & Governance</h2>
            <p className="section-subtitle">Meet the team driving our local mission</p>
          </div>
          <div className="grid grid-3">
            {team.map((t, idx) => (
              <div key={idx} className="card team-card text-center">
                <div className="team-avatar-placeholder flex-center">
                  <span>{t.name.split(' ').slice(1).join(' ').charAt(0)}</span>
                </div>
                <h3 className="team-name">{t.name}</h3>
                <span className="team-role">{t.role}</span>
                <button 
                  className="btn btn-text mt-md font-bold"
                  onClick={() => setSelectedMember(t)}
                >
                  Read Bio
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bio Modal */}
      {selectedMember && (
        <div className="modal-overlay flex-center" onClick={() => setSelectedMember(null)}>
          <div className="modal-content animate-fade-in" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelectedMember(null)} aria-label="Close Modal">
              <X size={20} />
            </button>
            <div className="modal-header">
              <h2 className="modal-title">{selectedMember.name}</h2>
              <span className="modal-subtitle text-secondary font-bold">{selectedMember.role}</span>
            </div>
            <div className="modal-body paragraph">
              <p>{selectedMember.bio}</p>
            </div>
            <div className="modal-footer mt-lg">
              <button className="btn btn-primary" onClick={() => setSelectedMember(null)}>Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
