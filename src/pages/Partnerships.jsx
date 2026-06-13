import { useState } from 'react';
import { Landmark, Briefcase, Globe, CheckCircle } from 'lucide-react';

export default function Partnerships() {
  const [formData, setFormData] = useState({
    orgName: '',
    contactName: '',
    email: '',
    orgType: 'ngo',
    interest: 'funding',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.orgName || !formData.contactName || !formData.email) return;
    setSubmitted(true);
  };

  const partnerTypes = [
    {
      icon: <Globe className="text-primary" size={28} />,
      title: 'Institutional Donors',
      desc: 'International foundations, embassies, and multilateral agencies funding long-term resilience and community health.'
    },
    {
      icon: <Landmark className="text-primary" size={28} />,
      title: 'Government Bodies',
      desc: 'Collaborating with national and county governments of Kenya to align programs with development agendas.'
    },
    {
      icon: <Briefcase className="text-primary" size={28} />,
      title: 'Corporate Partners',
      desc: 'Kenyan and global businesses aligning CSR strategies with grassroot community developments.'
    }
  ];

  return (
    <div className="partnerships-page animate-fade-in">
      {/* Page Header */}
      <section className="page-header">
        <div className="container">
          <h1>Partnerships</h1>
          <p className="page-header-desc">
            Working collaboratively with organizations to scale impact and build sustainable community ecosystems.
          </p>
        </div>
      </section>

      {/* Intro & Types */}
      <section className="section bg-white">
        <div className="container">
          <div className="text-center max-w-700 mb-xl">
            <h2 className="section-title">Partner With Us</h2>
            <p className="section-subtitle">Collaborating for local self-reliance</p>
            <p className="paragraph">
              Nawiri Impact Africa believes that sustainable development is not achieved in isolation. 
              We work closely with institutional funders, local county governments, and corporate entities to 
              implement programs that are community-driven and structurally sound.
            </p>
          </div>

          <div className="grid grid-3">
            {partnerTypes.map((type, idx) => (
              <div key={idx} className="card partner-type-card text-center">
                <div className="partner-type-icon-container flex-center mb-md">
                  {type.icon}
                </div>
                <h3 className="mb-sm font-bold">{type.title}</h3>
                <p className="paragraph-sm text-muted">{type.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Collaboration Form Section */}
      <section className="section bg-sand">
        <div className="container max-w-700">
          <div className="text-center mb-xl">
            <h2 className="section-title">Request Collaboration</h2>
            <p className="section-subtitle">Let’s discuss how we can work together</p>
          </div>

          <div className="card form-card">
            {!submitted ? (
              <form onSubmit={handleSubmit} className="partnership-inquiry-form">
                <div className="grid grid-2">
                  <div className="form-group">
                    <label className="form-label" htmlFor="orgName">Organization Name</label>
                    <input
                      id="orgName"
                      type="text"
                      className="form-control"
                      placeholder="e.g., Africa Development Initiative"
                      value={formData.orgName}
                      onChange={(e) => setFormData({...formData, orgName: e.target.value})}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="contactName">Contact Representative</label>
                    <input
                      id="contactName"
                      type="text"
                      className="form-control"
                      placeholder="Full Name"
                      value={formData.contactName}
                      onChange={(e) => setFormData({...formData, contactName: e.target.value})}
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-2">
                  <div className="form-group">
                    <label className="form-label" htmlFor="email">Work Email</label>
                    <input
                      id="email"
                      type="email"
                      className="form-control"
                      placeholder="representative@org.com"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Organization Type</label>
                    <select
                      className="form-control"
                      value={formData.orgType}
                      onChange={(e) => setFormData({...formData, orgType: e.target.value})}
                    >
                      <option value="ngo">NGO / Foundation</option>
                      <option value="corporate">Corporate Entity</option>
                      <option value="government">Government Agency</option>
                      <option value="academic">Academic / Research Institution</option>
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Primary Interest</label>
                  <select
                    className="form-control"
                    value={formData.interest}
                    onChange={(e) => setFormData({...formData, interest: e.target.value})}
                  >
                    <option value="funding">Joint Funding & Grants</option>
                    <option value="implementation">Project Co-implementation</option>
                    <option value="advocacy">Research & Policy Advocacy</option>
                    <option value="corporate-giving">Corporate CSR Giving</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="message">Collaboration Outline</label>
                  <textarea
                    id="message"
                    className="form-control"
                    rows="4"
                    placeholder="Briefly describe your proposal or how you would like to work with Nawiri Impact Africa."
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                  ></textarea>
                </div>

                <button type="submit" className="btn btn-primary w-full mt-md">
                  Send Collaboration Request
                </button>
              </form>
            ) : (
              <div className="form-success text-center">
                <CheckCircle className="text-success mb-md animate-fade-in" size={64} />
                <h3 className="font-bold mb-md">Request Sent Successfully</h3>
                <p className="paragraph mb-lg">
                  Thank you for reaching out. A partnerships representative will review your outline 
                  and contact you at <strong>{formData.email}</strong> within 3 business days.
                </p>
                <button className="btn btn-secondary" onClick={() => setSubmitted(false)}>
                  Submit Another Inquiry
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
