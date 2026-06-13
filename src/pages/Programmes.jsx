import { useState } from 'react';
import { Leaf, Users, Landmark, MapPin, Target } from 'lucide-react';

export default function Programmes() {
  const [activeTab, setActiveTab] = useState('livelihoods');

  const categories = [
    { id: 'livelihoods', name: 'Livelihoods & Climate', icon: <Leaf size={18} /> },
    { id: 'health', name: 'Community Health', icon: <Users size={18} /> },
    { id: 'education', name: 'Education & Youth', icon: <Landmark size={18} /> }
  ];

  const details = {
    livelihoods: {
      title: 'Climate Resilience & Sustainable Livelihoods',
      desc: 'We support rural smallholder farmers to survive climate variability through training in regenerative agriculture, dryland crops, and water management.',
      projects: [
        { name: 'Conservation Agriculture Training', location: 'Machakos County', reach: '5,000+ Farmers' },
        { name: 'Farm Pond & Water Harvesting', location: 'Kitui County', reach: '450 Households' },
        { name: 'Drought-Resistant Seed Distribution', location: 'Makueni County', reach: '12,000 Families' }
      ]
    },
    health: {
      title: 'Water, Sanitation, & Community Health',
      desc: 'Our health programs address preventative hygiene practices, clean water infrastructure installations, and maternal/child nutrition support networks.',
      projects: [
        { name: 'Shallow Wells Rehabilitation', location: 'Turkana County', reach: '8,500 Beneficiaries' },
        { name: 'Community Health Volunteer Training', location: 'Kajiado County', reach: '120 Active Volunteers' },
        { name: 'Maternal Nutrition Outreach', location: 'Samburu County', reach: '3,200 Mothers' }
      ]
    },
    education: {
      title: 'Youth Mentorship & Education Support',
      desc: 'Investing in Kenya’s future leaders by securing school scholarship access, supporting vocational skill builds, and guiding career mentorship.',
      projects: [
        { name: 'Secondary School Scholarship Fund', location: 'Nairobi & Kiambu', reach: '150 Scholars' },
        { name: 'Vocational Training Sponsorships', location: 'Nakuru County', reach: '75 Youth Enrolled' },
        { name: 'High School Mentorship Camps', location: 'Nationwide', reach: '1,200 Students' }
      ]
    }
  };

  const current = details[activeTab];

  return (
    <div className="programmes-page animate-fade-in">
      {/* Page Header */}
      <section className="page-header">
        <div className="container">
          <h1>Our Programmes</h1>
          <p className="page-header-desc">
            Empowering rural Kenyan communities with skills, resources, and sustainable solutions.
          </p>
        </div>
      </section>

      {/* Tabs Control */}
      <section className="section bg-white">
        <div className="container">
          <div className="tabs-container flex-center">
            <div className="tabs-list">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  className={`tab-btn flex-center ${activeTab === cat.id ? 'active' : ''}`}
                  onClick={() => setActiveTab(cat.id)}
                >
                  {cat.icon}
                  <span>{cat.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Current Category Details */}
          <div className="tab-panel mt-xl animate-fade-in" key={activeTab}>
            <div className="grid grid-2 align-items-center">
              <div className="panel-info">
                <span className="badge badge-primary mb-md">Active Focus</span>
                <h2 className="panel-title mb-md">{current.title}</h2>
                <p className="paragraph mb-xl">{current.desc}</p>
              </div>
              <div className="panel-projects">
                <h3 className="mb-lg font-bold">Current Active Projects</h3>
                <div className="projects-stack">
                  {current.projects.map((proj, idx) => (
                    <div key={idx} className="project-item-card">
                      <h4 className="project-item-title">{proj.name}</h4>
                      <div className="project-item-meta flex">
                        <div className="meta-block">
                          <MapPin size={14} className="text-secondary" />
                          <span>{proj.location}</span>
                        </div>
                        <div className="meta-block ml-lg">
                          <Target size={14} className="text-secondary" />
                          <span>{proj.reach}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
