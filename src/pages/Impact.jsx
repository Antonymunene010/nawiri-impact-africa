import { useState, useEffect } from 'react';
import { Sparkles, Calendar, BookOpen, X } from 'lucide-react';

function Counter({ endValue, duration = 1500 }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    // Extract number from string if needed, e.g. "150000" from "150k" or "150000+"
    const cleanNumber = parseInt(endValue.replace(/[^0-9]/g, ''));
    if (isNaN(cleanNumber)) {
      setCount(endValue);
      return;
    }

    const isPlus = endValue.includes('+');
    const isPercent = endValue.includes('%');
    const increment = Math.ceil(cleanNumber / (duration / 16)); // ~60fps
    
    const timer = setInterval(() => {
      start += increment;
      if (start >= cleanNumber) {
        clearInterval(timer);
        let finalDisplay = cleanNumber.toLocaleString();
        if (cleanNumber >= 1000) {
          // Format large numbers simply if requested, or keep raw clean text
          finalDisplay = cleanNumber.toLocaleString();
        }
        setCount(finalDisplay + (isPlus ? '+' : '') + (isPercent ? '%' : ''));
      } else {
        setCount(start.toLocaleString() + (isPlus ? '+' : '') + (isPercent ? '%' : ''));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [endValue, duration]);

  return <span>{count}</span>;
}

export default function Impact() {
  const [filter, setFilter] = useState('all');
  const [selectedStory, setSelectedStory] = useState(null);

  const stats = [
    { value: '150000+', label: 'People Served' },
    { value: '12000+', label: 'Farmers Trained' },
    { value: '92%', label: 'Water Security Rate' },
    { value: '150+', label: 'Scholarships Awarded' }
  ];

  const stories = [
    {
      id: 1,
      category: 'livelihoods',
      title: 'Harvesting Water in drylands: Mwende’s Story',
      summary: 'How sand dams and farm ponds changed farming for a mother of five in Kitui.',
      fullText: 'Mwende lives in Kitui, where rains are unreliable. Before Nawiri (then World Relief) built a sand dam near her farm, she spent four hours daily fetching water. Now, with a farm pond and training in conservation farming, Mwende grows drought-resistant maize, beans, and vegetables year-round. She has tripled her yield and can pay school fees for her five children.',
      date: 'Feb 2026',
      author: 'Livelihoods Team'
    },
    {
      id: 2,
      category: 'health',
      title: 'Restoring Clean Water to Turkana Communities',
      summary: 'Rehabilitated boreholes bring clean water and health to over 2,000 households.',
      fullText: 'Clean water was a luxury in Mwamba village, Turkana. Waterborne diseases were common, affecting children under five. Through our community health team, the local borehole was repaired and fitted with solar-powered pumps. We also formed a local water committee to manage maintenance. Today, waterborne illnesses have dropped by 80% and the community independently manages the well.',
      date: 'Jan 2026',
      author: 'Health Team'
    },
    {
      id: 3,
      category: 'education',
      title: 'A Scholar’s Journey: From Slum to University',
      summary: 'How secondary school scholarships unlocked a future for Peter in Nairobi.',
      fullText: 'Peter grew up in Mathare, Nairobi, with a passion for mathematics. His family could not afford secondary school fees. Through Nawiri’s scholarship and mentoring program, Peter attended secondary school and scored an A-minus in his final KCSE exams. He has been admitted to university to study Computer Science and volunteers during holidays to mentor younger scholars.',
      date: 'Mar 2026',
      author: 'Youth Coordinator'
    }
  ];

  const filteredStories = filter === 'all' 
    ? stories 
    : stories.filter(s => s.category === filter);

  return (
    <div className="impact-page animate-fade-in">
      {/* Page Header */}
      <section className="page-header">
        <div className="container">
          <h1>Our Impact</h1>
          <p className="page-header-desc">
            Tangible, life-changing progress driven by community resilience and local governance.
          </p>
        </div>
      </section>

      {/* Metrics Counters Section */}
      <section className="section bg-white">
        <div className="container">
          <div className="grid grid-4 stats-counter-grid">
            {stats.map((s, idx) => (
              <div key={idx} className="stat-counter-card text-center">
                <span className="counter-number">
                  <Counter endValue={s.value} />
                </span>
                <span className="counter-label">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stories Filters */}
      <section className="section bg-sand">
        <div className="container">
          <div className="text-center mb-xl">
            <h2 className="section-title">Community Impact Stories</h2>
            <p className="section-subtitle">Real changes told by the communities we support</p>
          </div>

          <div className="filters-container flex-center mb-xl">
            <div className="filters-list">
              <button className={`filter-btn ${filter === 'all' ? 'active' : ''}`} onClick={() => setFilter('all')}>All Stories</button>
              <button className={`filter-btn ${filter === 'livelihoods' ? 'active' : ''}`} onClick={() => setFilter('livelihoods')}>Livelihoods</button>
              <button className={`filter-btn ${filter === 'health' ? 'active' : ''}`} onClick={() => setFilter('health')}>Health</button>
              <button className={`filter-btn ${filter === 'education' ? 'active' : ''}`} onClick={() => setFilter('education')}>Education</button>
            </div>
          </div>

          <div className="grid grid-3 stories-grid">
            {filteredStories.map((story) => (
              <div key={story.id} className="card story-card flex flex-col">
                <div className="story-meta flex mb-md">
                  <span className="badge badge-primary">{story.category}</span>
                  <div className="story-date flex-center ml-auto text-muted">
                    <Calendar size={14} className="mr-xs" />
                    <span>{story.date}</span>
                  </div>
                </div>
                <h3 className="story-title mb-md">{story.title}</h3>
                <p className="story-summary paragraph mb-lg flex-grow">{story.summary}</p>
                <button 
                  className="btn btn-primary w-full flex-center"
                  onClick={() => setSelectedStory(story)}
                >
                  <BookOpen size={16} />
                  <span>Read Full Story</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story Bio Modal */}
      {selectedStory && (
        <div className="modal-overlay flex-center" onClick={() => setSelectedStory(null)}>
          <div className="modal-content animate-fade-in" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelectedStory(null)} aria-label="Close Modal">
              <X size={20} />
            </button>
            <div className="modal-header">
              <span className="badge badge-primary mb-sm">{selectedStory.category}</span>
              <h2 className="modal-title mt-xs">{selectedStory.title}</h2>
              <div className="modal-meta flex mt-xs text-muted">
                <Sparkles size={14} className="text-secondary mr-xs" />
                <span>Written by: {selectedStory.author}</span>
              </div>
            </div>
            <div className="modal-body paragraph">
              <p>{selectedStory.fullText}</p>
            </div>
            <div className="modal-footer mt-lg">
              <button className="btn btn-primary" onClick={() => setSelectedStory(null)}>Close Story</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
