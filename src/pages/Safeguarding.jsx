import { useState } from 'react';
import { ShieldAlert, AlertTriangle, FileText, Download, CheckCircle, Copy } from 'lucide-react';

export default function Safeguarding() {
  const [formData, setFormData] = useState({
    type: 'psea',
    description: '',
    date: '',
    location: '',
    anonymous: 'true',
    contact: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [trackingCode, setTrackingCode] = useState('');
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.description || !formData.location) return;

    // Generate random tracking number
    const randomCode = 'NW-' + Math.floor(100000 + Math.random() * 900000);
    setTrackingCode(randomCode);
    setSubmitted(true);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(trackingCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleReset = () => {
    setFormData({
      type: 'psea',
      description: '',
      date: '',
      location: '',
      anonymous: 'true',
      contact: ''
    });
    setSubmitted(false);
    setTrackingCode('');
  };

  const policies = [
    { name: 'Safeguarding & PSEA Policy', size: '342 KB', date: 'Jan 2026' },
    { name: 'Child Protection Policy', size: '280 KB', date: 'Jan 2026' },
    { name: 'Whistleblowing & Code of Conduct', size: '185 KB', date: 'Feb 2026' },
    { name: 'Anti-Fraud & Corruption Policy', size: '210 KB', date: 'Mar 2026' }
  ];

  return (
    <div className="safeguarding-page animate-fade-in">
      {/* Page Header */}
      <section className="page-header">
        <div className="container">
          <h1>Safeguarding & Policies</h1>
          <p className="page-header-desc">
            Our commitment to accountability, zero tolerance for abuse, and safe operations.
          </p>
        </div>
      </section>

      {/* Policy Standards */}
      <section className="section bg-white">
        <div className="container grid grid-2">
          <div className="policy-intro">
            <h2 className="section-title">Zero Tolerance Standards</h2>
            <p className="section-subtitle">Keeping communities safe and protected</p>
            <p className="paragraph mb-md">
              Nawiri Impact Africa maintains a zero-tolerance policy towards sexual exploitation, 
              abuse, harassment, and fraud. We are fully committed to creating a safe, respectful environment 
              for all staff, partners, and—most importantly—the communities we serve.
            </p>
            <p className="paragraph mb-md">
              We align with donor requirements and international standards. All representatives of 
              Nawiri are bound by our Code of Conduct and Safeguarding guidelines.
            </p>
            <div className="policy-standards-list">
              <div className="standard-item">
                <ShieldAlert className="text-secondary flex-shrink-0" size={24} />
                <div>
                  <h4>Protection from Exploitation & Abuse (PSEA)</h4>
                  <p className="paragraph">All services and aid are free. Seeking or receiving sexual favors in exchange for aid is strictly prohibited.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="policy-downloads">
            <h3 className="mb-lg font-bold">Policy Documents</h3>
            <ul className="downloads-list">
              {policies.map((p, idx) => (
                <li key={idx} className="download-item">
                  <div className="download-info">
                    <FileText size={20} className="text-primary" />
                    <div>
                      <span className="download-name">{p.name}</span>
                      <span className="download-meta">{p.size} • Revised {p.date}</span>
                    </div>
                  </div>
                  <a href="#" className="download-btn flex-center" onClick={(e) => e.preventDefault()} aria-label={`Download ${p.name}`}>
                    <Download size={16} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Whistleblower Reporting */}
      <section className="section bg-sand">
        <div className="container max-w-700">
          <div className="text-center mb-xl">
            <AlertTriangle className="text-danger mb-md" size={48} />
            <h2 className="section-title">Confidential Whistleblower Channel</h2>
            <p className="section-subtitle">File an anonymous incident report securely</p>
          </div>

          <div className="card reporting-card">
            {!submitted ? (
              <form onSubmit={handleSubmit} className="safeguarding-form">
                <div className="form-group">
                  <label className="form-label">Incident Type</label>
                  <select 
                    className="form-control"
                    value={formData.type}
                    onChange={(e) => setFormData({...formData, type: e.target.value})}
                  >
                    <option value="psea">Exploitation / Abuse of Power (PSEA)</option>
                    <option value="fraud">Fraud / Financial Corruption</option>
                    <option value="harassment">Workplace Harassment / Abuse</option>
                    <option value="other">Other Violation of Code of Conduct</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="description">Incident Description</label>
                  <textarea
                    id="description"
                    className="form-control"
                    rows="5"
                    placeholder="Provide details of the incident. Please include what happened, who was involved, and any specific details you can recall."
                    value={formData.description}
                    onChange={(e) => setFormData({...formData, description: e.target.value})}
                    required
                  ></textarea>
                </div>

                <div className="grid grid-2">
                  <div className="form-group">
                    <label className="form-label" htmlFor="date">Date of Incident</label>
                    <input
                      id="date"
                      type="date"
                      className="form-control"
                      value={formData.date}
                      onChange={(e) => setFormData({...formData, date: e.target.value})}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="location">Location / Region</label>
                    <input
                      id="location"
                      type="text"
                      className="form-control"
                      placeholder="e.g., Machakos, Turkana, Nairobi"
                      value={formData.location}
                      onChange={(e) => setFormData({...formData, location: e.target.value})}
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">How would you like to submit this report?</label>
                  <div className="radio-group">
                    <label className="radio-label">
                      <input
                        type="radio"
                        name="anonymous"
                        value="true"
                        checked={formData.anonymous === 'true'}
                        onChange={(e) => setFormData({...formData, anonymous: e.target.value})}
                      />
                      Submit anonymously (Identity protected)
                    </label>
                    <label className="radio-label mt-sm">
                      <input
                        type="radio"
                        name="anonymous"
                        value="false"
                        checked={formData.anonymous === 'false'}
                        onChange={(e) => setFormData({...formData, anonymous: e.target.value})}
                      />
                      Include my contact details (Optional)
                    </label>
                  </div>
                </div>

                {formData.anonymous === 'false' && (
                  <div className="form-group animate-fade-in">
                    <label className="form-label" htmlFor="contact">Contact Information</label>
                    <input
                      id="contact"
                      type="text"
                      className="form-control"
                      placeholder="Name, email, or phone number"
                      value={formData.contact}
                      onChange={(e) => setFormData({...formData, contact: e.target.value})}
                      required={formData.anonymous === 'false'}
                    />
                  </div>
                )}

                <button type="submit" className="btn btn-primary w-full mt-md">
                  Submit Confidential Report
                </button>
              </form>
            ) : (
              <div className="report-success text-center">
                <CheckCircle className="text-success mb-md" size={64} />
                <h3 className="font-bold mb-md">Report Submitted Securely</h3>
                <p className="paragraph mb-lg">
                  Thank you. Your report has been registered. It will be reviewed directly by the 
                  Safeguarding & Compliance Committee.
                </p>
                <div className="tracking-code-box">
                  <span className="tracking-label">Your Tracking Code</span>
                  <div className="tracking-code flex-center">
                    <code>{trackingCode}</code>
                    <button className="btn btn-text copy-btn" onClick={handleCopy} aria-label="Copy Tracking Code">
                      {copied ? 'Copied!' : <Copy size={16} />}
                    </button>
                  </div>
                </div>
                <p className="paragraph-sm text-muted mt-md">
                  Keep this tracking code to check status updates in the future.
                </p>
                <button className="btn btn-secondary mt-xl" onClick={handleReset}>
                  File Another Report
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
