import { useState } from 'react';
import { Briefcase, Calendar, MapPin, X, CheckCircle, Upload } from 'lucide-react';

export default function Careers() {
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [selectedJob, setSelectedJob] = useState(null);
  const [applyMode, setApplyMode] = useState(false);
  const [applied, setApplied] = useState(false);
  const [fileName, setFileName] = useState('');

  const [applyForm, setApplyForm] = useState({
    name: '',
    email: '',
    phone: '',
    coverLetter: ''
  });

  const jobs = [
    {
      id: 1,
      category: 'programmes',
      title: 'Climate Smart Agriculture Officer',
      location: 'Makueni County, Kenya',
      type: 'Full-time',
      posted: 'June 10, 2026',
      desc: 'Responsible for training farmer groups in conservation agriculture practices, farm ponds setup, and drought-adaptative crops.',
      requirements: [
        'Bachelor’s degree in Agronomy, Sustainable Agriculture, or related field.',
        'At least 3 years experience working with rural farmer cooperatives.',
        'Fluency in English, Swahili, and local languages spoken in Makueni.',
        'Ability to ride a motorcycle (valid license required).'
      ]
    },
    {
      id: 2,
      category: 'finance',
      title: 'Senior Grants Compliance Officer',
      location: 'Nairobi (Head Office)',
      type: 'Full-time',
      posted: 'June 08, 2026',
      desc: 'Manages compliance reviews for international institutional grants, financial tracking, and quarterly reporting cycles.',
      requirements: [
        'Degree in Finance, CPA-K, or international equivalent.',
        'Minimum 5 years experience managing institutional NGO grants (e.g., USAID, EU, World Relief).',
        'Proven expert in financial spreadsheets and accounting software.'
      ]
    },
    {
      id: 3,
      category: 'fieldwork',
      title: 'WASH Technical Specialist',
      location: 'Turkana County, Kenya',
      type: 'Contract (12 Months)',
      posted: 'June 12, 2026',
      desc: 'Supervises shallow wells construction, solar-pump installations, and trains local borehole management water committees.',
      requirements: [
        'Diploma or Degree in Water Engineering, Hydrology, or civil structures.',
        '2+ years working in remote arid areas implementing WASH projects.',
        'Knowledge of solar-powered hydraulic setups.'
      ]
    }
  ];

  const handleApplySubmit = (e) => {
    e.preventDefault();
    if (!applyForm.name || !applyForm.email || !applyForm.phone) return;
    setApplied(true);
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFileName(file.name);
    }
  };

  const closeJobModal = () => {
    setSelectedJob(null);
    setApplyMode(false);
    setApplied(false);
    setFileName('');
    setApplyForm({ name: '', email: '', phone: '', coverLetter: '' });
  };

  const filteredJobs = jobs.filter((job) => {
    const matchesCategory = filter === 'all' || job.category === filter;
    const matchesSearch = job.title.toLowerCase().includes(search.toLowerCase()) || 
                          job.location.toLowerCase().includes(search.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="careers-page animate-fade-in">
      {/* Page Header */}
      <section className="page-header">
        <div className="container">
          <h1>Careers & Volunteering</h1>
          <p className="page-header-desc">
            Join a passionate team dedicated to local empowerment, transparency, and sustainable impact.
          </p>
        </div>
      </section>

      {/* Intro and Filters */}
      <section className="section bg-white">
        <div className="container">
          <div className="text-center max-w-700 mb-xl">
            <h2 className="section-title">Work With Us</h2>
            <p className="section-subtitle">Impact-driven careers in community development</p>
            <p className="paragraph">
              Nawiri Impact Africa offers a professional, collaborative environment. We value gender equity, 
              local leadership, and accountability. See our open vacancies below.
            </p>
          </div>

          {/* Search and Category Filters */}
          <div className="careers-controls mb-xl">
            <div className="search-box">
              <input
                type="text"
                className="form-control"
                placeholder="Search jobs by title or location..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <div className="filters-list mt-md flex-center">
              <button className={`filter-btn ${filter === 'all' ? 'active' : ''}`} onClick={() => setFilter('all')}>All Departments</button>
              <button className={`filter-btn ${filter === 'programmes' ? 'active' : ''}`} onClick={() => setFilter('programmes')}>Programmes</button>
              <button className={`filter-btn ${filter === 'finance' ? 'active' : ''}`} onClick={() => setFilter('finance')}>Finance</button>
              <button className={`filter-btn ${filter === 'fieldwork' ? 'active' : ''}`} onClick={() => setFilter('fieldwork')}>Field Work</button>
            </div>
          </div>

          {/* Job Listings Grid */}
          <div className="jobs-stack">
            {filteredJobs.length > 0 ? (
              filteredJobs.map((job) => (
                <div key={job.id} className="card job-card flex justify-between align-items-center mb-md">
                  <div className="job-info">
                    <span className="badge badge-primary mb-xs">{job.type}</span>
                    <h3 className="job-title font-bold mt-xs">{job.title}</h3>
                    <div className="job-meta flex mt-xs text-muted">
                      <div className="meta-block">
                        <MapPin size={14} className="text-secondary" />
                        <span>{job.location}</span>
                      </div>
                      <div className="meta-block ml-lg">
                        <Calendar size={14} className="text-secondary" />
                        <span>Posted {job.posted}</span>
                      </div>
                    </div>
                  </div>
                  <button 
                    className="btn btn-outline"
                    onClick={() => setSelectedJob(job)}
                  >
                    View Position
                  </button>
                </div>
              ))
            ) : (
              <div className="text-center p-xl card">
                <Briefcase size={48} className="text-muted mb-md mx-auto" style={{ margin: '0 auto' }} />
                <h3 className="font-bold">No positions found</h3>
                <p className="paragraph-sm text-muted">Try adjusting your search query or department filter.</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Position / Apply Modal */}
      {selectedJob && (
        <div className="modal-overlay flex-center" onClick={closeJobModal}>
          <div className="modal-content large-modal animate-fade-in" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closeJobModal} aria-label="Close Modal">
              <X size={20} />
            </button>

            {!applyMode ? (
              // Job details view
              <div className="job-details-view">
                <div className="modal-header">
                  <span className="badge badge-primary">{selectedJob.type}</span>
                  <h2 className="modal-title mt-sm">{selectedJob.title}</h2>
                  <div className="flex text-muted mt-xs">
                    <MapPin size={14} className="text-secondary mr-xs" />
                    <span>{selectedJob.location}</span>
                  </div>
                </div>

                <div className="modal-body paragraph">
                  <div className="job-desc mb-lg">
                    <h4 className="font-bold mb-xs text-primary">Role Overview</h4>
                    <p>{selectedJob.desc}</p>
                  </div>
                  <div className="job-reqs">
                    <h4 className="font-bold mb-xs text-primary">Requirements & Qualifications</h4>
                    <ul className="bullets-list">
                      {selectedJob.requirements.map((req, idx) => (
                        <li key={idx} style={{ listStyle: 'disc', marginLeft: '1.5rem', marginBottom: '0.25rem' }}>{req}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="modal-footer mt-xl">
                  <button className="btn btn-secondary w-full" onClick={() => setApplyMode(true)}>
                    Apply For This Position
                  </button>
                </div>
              </div>
            ) : !applied ? (
              // Apply Form view
              <div className="apply-form-view">
                <div className="modal-header">
                  <h2 className="modal-title">Apply: {selectedJob.title}</h2>
                  <p className="paragraph-sm text-muted">Please fill in your application details.</p>
                </div>

                <form onSubmit={handleApplySubmit} className="modal-body">
                  <div className="form-group">
                    <label className="form-label" htmlFor="applicantName">Full Name</label>
                    <input
                      id="applicantName"
                      type="text"
                      className="form-control"
                      placeholder="e.g., Jane Doe"
                      value={applyForm.name}
                      onChange={(e) => setApplyForm({...applyForm, name: e.target.value})}
                      required
                    />
                  </div>

                  <div className="grid grid-2">
                    <div className="form-group">
                      <label className="form-label" htmlFor="applicantEmail">Email Address</label>
                      <input
                        id="applicantEmail"
                        type="email"
                        className="form-control"
                        placeholder="jane.doe@email.com"
                        value={applyForm.email}
                        onChange={(e) => setApplyForm({...applyForm, email: e.target.value})}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label" htmlFor="applicantPhone">Phone Number</label>
                      <input
                        id="applicantPhone"
                        type="tel"
                        className="form-control"
                        placeholder="e.g., 0700000000"
                        value={applyForm.phone}
                        onChange={(e) => setApplyForm({...applyForm, phone: e.target.value})}
                        required
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Upload CV / Resume (PDF)</label>
                    <div className="file-upload-container">
                      <input
                        type="file"
                        id="resume-file"
                        className="file-input-hidden"
                        accept=".pdf"
                        onChange={handleFileChange}
                        required
                      />
                      <label htmlFor="resume-file" className="file-upload-label flex-center">
                        <Upload size={18} className="mr-sm text-secondary" />
                        <span>{fileName ? fileName : 'Choose PDF File'}</span>
                      </label>
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="coverLetter">Why Nawiri? (Short Pitch)</label>
                    <textarea
                      id="coverLetter"
                      className="form-control"
                      rows="3"
                      placeholder="Briefly pitch why you are a good fit for this role."
                      value={applyForm.coverLetter}
                      onChange={(e) => setApplyForm({...applyForm, coverLetter: e.target.value})}
                    ></textarea>
                  </div>

                  <div className="flex gap-md mt-lg">
                    <button type="button" className="btn btn-outline" style={{ flex: 1 }} onClick={() => setApplyMode(false)}>
                      Back
                    </button>
                    <button type="submit" className="btn btn-primary" style={{ flex: 2 }}>
                      Submit Application
                    </button>
                  </div>
                </form>
              </div>
            ) : (
              // Application Success view
              <div className="apply-success-view text-center">
                <CheckCircle className="text-success mb-md animate-fade-in" size={64} />
                <h3 className="font-bold mb-md">Application Submitted</h3>
                <p className="paragraph mb-lg">
                  Thank you, <strong>{applyForm.name}</strong>. Your CV has been registered. Our HR team 
                  will review your credentials and contact you at <strong>{applyForm.email}</strong> if you are shortlisted.
                </p>
                <button className="btn btn-primary w-full" onClick={closeJobModal}>
                  Close Window
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
