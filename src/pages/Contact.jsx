import { useState } from 'react';
import { Mail, Phone, MapPin, CheckCircle, Clock } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    department: 'general',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setSubmitted(true);
  };

  const departments = {
    general: 'General Inquiries Team',
    donations: 'Donation & Supporter Relations',
    partnerships: 'Partnerships & Grants Directorate',
    careers: 'Human Resources & Careers Desk'
  };

  return (
    <div className="contact-page animate-fade-in">
      {/* Page Header */}
      <section className="page-header">
        <div className="container">
          <h1>Contact Us</h1>
          <p className="page-header-desc">
            Reach out to our offices in Kenya. We welcome inquiries, donor engagement, and partnership proposals.
          </p>
        </div>
      </section>

      {/* Main Grid */}
      <section className="section bg-white">
        <div className="container grid grid-2 alignment-grid">
          {/* Info Column */}
          <div className="contact-info-column">
            <h2 className="section-title">Get in Touch</h2>
            <p className="section-subtitle">We are here to answer your questions</p>
            <p className="paragraph mb-xl">
              Use the contact details below to reach our teams directly, or send us a message 
              using the form. Our teams generally respond within 24–48 hours.
            </p>

            <div className="contact-cards-stack">
              <div className="card contact-item-card flex align-items-center">
                <MapPin size={24} className="text-secondary mr-md flex-shrink-0" />
                <div>
                  <h4 className="font-bold">Main Office</h4>
                  <p className="paragraph-sm text-muted">Amani Plaza, 3rd Floor, Westlands, Nairobi, Kenya</p>
                </div>
              </div>

              <div className="card contact-item-card flex align-items-center">
                <Phone size={24} className="text-secondary mr-md flex-shrink-0" />
                <div>
                  <h4 className="font-bold">Phone Support</h4>
                  <p className="paragraph-sm text-muted">+254 700 000000 / +254 200 000000</p>
                </div>
              </div>

              <div className="card contact-item-card flex align-items-center">
                <Mail size={24} className="text-secondary mr-md flex-shrink-0" />
                <div>
                  <h4 className="font-bold">Email Addresses</h4>
                  <p className="paragraph-sm text-muted">info@nawiriimpact.org / donor@nawiriimpact.org</p>
                </div>
              </div>

              <div className="card contact-item-card flex align-items-center">
                <Clock size={24} className="text-secondary mr-md flex-shrink-0" />
                <div>
                  <h4 className="font-bold">Working Hours</h4>
                  <p className="paragraph-sm text-muted">Monday – Friday: 8:00 AM – 5:00 PM (EAT)</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form Column */}
          <div className="contact-form-column">
            <div className="card form-card">
              {!submitted ? (
                <form onSubmit={handleSubmit} className="contact-form">
                  <div className="form-group">
                    <label className="form-label" htmlFor="contactName">Your Name</label>
                    <input
                      id="contactName"
                      type="text"
                      className="form-control"
                      placeholder="Full Name"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="contactEmail">Email Address</label>
                    <input
                      id="contactEmail"
                      type="email"
                      className="form-control"
                      placeholder="name@email.com"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Route to Department</label>
                    <select
                      className="form-control"
                      value={formData.department}
                      onChange={(e) => setFormData({...formData, department: e.target.value})}
                    >
                      <option value="general">General Inquiries</option>
                      <option value="donations">Donations & Support</option>
                      <option value="partnerships">Partnerships & Grants</option>
                      <option value="careers">Careers & Volunteering</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="contactSubject">Subject</label>
                    <input
                      id="contactSubject"
                      type="text"
                      className="form-control"
                      placeholder="What is this regarding?"
                      value={formData.subject}
                      onChange={(e) => setFormData({...formData, subject: e.target.value})}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="contactMessage">Message</label>
                    <textarea
                      id="contactMessage"
                      className="form-control"
                      rows="5"
                      placeholder="Type your message details here..."
                      value={formData.message}
                      onChange={(e) => setFormData({...formData, message: e.target.value})}
                      required
                    ></textarea>
                  </div>

                  <button type="submit" className="btn btn-primary w-full mt-md">
                    Send Message
                  </button>
                </form>
              ) : (
                <div className="form-success text-center">
                  <CheckCircle className="text-success mb-md animate-fade-in" size={64} />
                  <h3 className="font-bold mb-md">Message Sent</h3>
                  <p className="paragraph mb-lg">
                    Thank you, <strong>{formData.name}</strong>. Your message has been routed to our 
                    <strong> {departments[formData.department]}</strong>.
                  </p>
                  <p className="paragraph-sm text-muted mb-lg">
                    We will get back to you at <strong>{formData.email}</strong> as soon as possible.
                  </p>
                  <button className="btn btn-secondary" onClick={() => setSubmitted(false)}>
                    Send Another Message
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
