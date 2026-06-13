import { FileText, Download, ShieldCheck, HelpCircle } from 'lucide-react';
import { useState } from 'react';

export default function Reports() {
  const [downloadingId, setDownloadingId] = useState(null);

  const reports = [
    { id: 1, type: 'annual', name: 'Nawiri Impact Africa Annual Report 2025', desc: 'Summary of community resilience projects, healthcare outreach, and financial highlights.', size: '2.4 MB', date: 'March 2026' },
    { id: 2, type: 'financial', name: 'Audited Financial Statements FY2025', desc: 'Full financial audit conducted by independent auditors showing resource allocations.', size: '1.2 MB', date: 'March 2026' },
    { id: 3, type: 'annual', name: 'World Relief Kenya Impact Report 2024', desc: 'Pre-transition country report highlighting livelihoods and emergency interventions.', size: '3.1 MB', date: 'April 2025' },
    { id: 4, type: 'financial', name: 'Audited Financial Statements FY2024', desc: 'Financial records and compliance reviews for the 2024 operational cycle.', size: '980 KB', date: 'May 2025' }
  ];

  const handleDownload = (id, filename) => {
    setDownloadingId(id);
    setTimeout(() => {
      setDownloadingId(null);
      // Simulate file download by creating a fake text file
      const element = document.createElement("a");
      const file = new Blob([`Simulated PDF document content for ${filename}`], {type: 'text/plain'});
      element.href = URL.createObjectURL(file);
      element.download = `${filename.toLowerCase().replace(/ /g, "_")}.pdf`;
      document.body.appendChild(element);
      element.click();
      document.body.removeChild(element);
    }, 1500);
  };

  return (
    <div className="reports-page animate-fade-in">
      {/* Page Header */}
      <section className="page-header">
        <div className="container">
          <h1>Reports & Financials</h1>
          <p className="page-header-desc">
            Demonstrating our commitment to transparency, financial integrity, and accountability.
          </p>
        </div>
      </section>

      {/* Compliance Notice */}
      <section className="section bg-white">
        <div className="container grid grid-2 alignment-grid">
          <div className="compliance-text">
            <h2 className="section-title">Accountability & Openness</h2>
            <p className="section-subtitle">A trusted local partner for community development</p>
            <p className="paragraph mb-md">
              Transitioning to an independent local NGO strengthens our responsibility to remain transparent. 
              We publish our annual impact evaluations and audited financial accounts openly so donors, partners, 
              and the government can track our resource utilization.
            </p>
            <div className="compliance-features">
              <div className="compliance-item flex mb-md">
                <ShieldCheck className="text-secondary mr-md flex-shrink-0" size={24} />
                <p className="paragraph">
                  <strong>Independent Audits:</strong> Financial accounts are audited annually by certified independent public accountants.
                </p>
              </div>
              <div className="compliance-item flex">
                <HelpCircle className="text-secondary mr-md flex-shrink-0" size={24} />
                <p className="paragraph">
                  <strong>Resource Focus:</strong> At least 85% of all resources are directed directly into community-level programs.
                </p>
              </div>
            </div>
          </div>

          <div className="reports-list-container">
            <h3 className="mb-lg font-bold">Annual Reports & Audits</h3>
            <div className="reports-stack">
              {reports.map((report) => (
                <div key={report.id} className="card report-item-card flex justify-between align-items-center">
                  <div className="report-item-info">
                    <div className="flex align-items-center mb-xs">
                      <FileText size={18} className="text-primary mr-sm" />
                      <span className="badge badge-primary">{report.type === 'annual' ? 'Impact Report' : 'Financial Statement'}</span>
                    </div>
                    <h4 className="report-item-title">{report.name}</h4>
                    <p className="report-item-desc paragraph-sm text-muted">{report.desc}</p>
                    <span className="report-item-meta text-muted">{report.size} • Published {report.date}</span>
                  </div>
                  <button 
                    className={`btn ${downloadingId === report.id ? 'btn-outline' : 'btn-primary'} flex-center`}
                    onClick={() => handleDownload(report.id, report.name)}
                    disabled={downloadingId !== null}
                    aria-label={`Download ${report.name}`}
                  >
                    <Download size={16} />
                    <span>{downloadingId === report.id ? 'Downloading...' : 'Download'}</span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
