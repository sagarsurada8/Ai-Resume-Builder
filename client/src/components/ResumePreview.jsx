import React, { useState, useEffect, useRef } from 'react';

export default function ResumePreview({
  resumeData,
  selectedTemplate,
  accentColor,
  fontFamily,
  lineSpacing
}) {
  const { personalInfo, summary, experience, education, skills, projects, certifications } = resumeData;
  const containerRef = useRef(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const updateScale = () => {
      if (!containerRef.current) return;
      const containerWidth = containerRef.current.clientWidth;
      const padding = 40; // horizontal padding buffer
      const targetWidth = 794; // 210mm in pixels at 96 DPI
      const availableWidth = containerWidth - padding;
      
      if (availableWidth < targetWidth && availableWidth > 0) {
        setScale(availableWidth / targetWidth);
      } else {
        setScale(1);
      }
    };

    updateScale();
    window.addEventListener('resize', updateScale);
    
    let resizeObserver;
    if (containerRef.current) {
      resizeObserver = new ResizeObserver(updateScale);
      resizeObserver.observe(containerRef.current);
    }

    return () => {
      window.removeEventListener('resize', updateScale);
      if (resizeObserver) resizeObserver.disconnect();
    };
  }, []);

  // Custom Inline Variable Styles
  const styleVariables = {
    '--accent': accentColor,
    '--border-focus': accentColor,
    '--accent-bg': `${accentColor}14`, // Add alpha hex for background (approx 8%)
    '--accent-border': `${accentColor}40`, // Add alpha hex for border (approx 25%)
    'zoom': scale
  };

  // Helper to split description paragraphs/bullets safely
  const renderDescription = (text) => {
    if (!text) return null;
    const lines = text
      .split(/\r?\n|•/)
      .map(line => line.trim())
      .filter(line => line.length > 0);

    if (lines.length <= 1 && !text.includes('•') && !text.includes('\n')) {
      return <p className="resume-item-desc">{text}</p>;
    }

    return (
      <ul style={{
        marginTop: '6px',
        paddingLeft: '16px',
        listStyleType: 'disc',
        fontSize: '9.5pt',
        color: '#334155',
        lineHeight: '1.4'
      }}>
        {lines.map((line, i) => (
          <li key={i} style={{ marginBottom: '3px' }}>{line}</li>
        ))}
      </ul>
    );
  };

  const getContactInfoList = () => {
    const list = [];
    if (personalInfo.email) list.push({ label: 'Email', val: personalInfo.email, href: `mailto:${personalInfo.email}` });
    if (personalInfo.phone) list.push({ label: 'Phone', val: personalInfo.phone });
    if (personalInfo.location) list.push({ label: 'Location', val: personalInfo.location });
    if (personalInfo.website) list.push({ label: 'Web', val: personalInfo.website, href: personalInfo.website.startsWith('http') ? personalInfo.website : `https://${personalInfo.website}` });
    if (personalInfo.linkedin) list.push({ label: 'LinkedIn', val: personalInfo.linkedin, href: personalInfo.linkedin.startsWith('http') ? personalInfo.linkedin : `https://${personalInfo.linkedin}` });
    if (personalInfo.github) list.push({ label: 'GitHub', val: personalInfo.github, href: personalInfo.github.startsWith('http') ? personalInfo.github : `https://${personalInfo.github}` });
    return list;
  };

  const contactList = getContactInfoList();

  // 1. CLASSIC TEMPLATE RENDERER
  const renderClassic = () => (
    <div className="classic-template">
      <div className="resume-header">
        <div className="resume-name">{personalInfo.fullName || 'Your Name'}</div>
        <div className="resume-title">{personalInfo.title || 'Professional Title'}</div>
        <div className="resume-contact">
          {contactList.map((c, i) => (
            <React.Fragment key={i}>
              {i > 0 && <span className="contact-separator">•</span>}
              <span className="contact-item">
                {c.href ? <a href={c.href} target="_blank" rel="noreferrer" style={{color: 'inherit'}}>{c.val}</a> : c.val}
              </span>
            </React.Fragment>
          ))}
        </div>
      </div>

      {summary && (
        <div className="resume-section">
          <div className="resume-section-title">Professional Summary</div>
          <p className="resume-item-desc" style={{fontStyle: 'italic'}}>{summary}</p>
        </div>
      )}

      {experience && experience.length > 0 && (
        <div className="resume-section">
          <div className="resume-section-title">Work Experience</div>
          {experience.map((exp, i) => (
            <div key={exp.id || i} className="resume-item">
              <div className="resume-item-header">
                <span>{exp.company}</span>
                <span>{exp.startDate} – {exp.endDate}</span>
              </div>
              <div className="resume-item-sub">
                <span>{exp.role}</span>
                <span>{exp.location}</span>
              </div>
              {renderDescription(exp.description)}
            </div>
          ))}
        </div>
      )}

      {education && education.length > 0 && (
        <div className="resume-section">
          <div className="resume-section-title">Education</div>
          {education.map((edu, i) => (
            <div key={edu.id || i} className="resume-item">
              <div className="resume-item-header">
                <span>{edu.school}</span>
                <span>{edu.startDate} – {edu.endDate}</span>
              </div>
              <div className="resume-item-sub">
                <span>{edu.degree} {edu.fieldOfStudy ? `in ${edu.fieldOfStudy}` : ''}</span>
                <span>{edu.location}</span>
              </div>
              {edu.description && <p className="resume-item-desc" style={{fontSize: '9.5pt', color: '#475569'}}>{edu.description}</p>}
            </div>
          ))}
        </div>
      )}

      {skills && skills.length > 0 && (
        <div className="resume-section">
          <div className="resume-section-title">Skills & Expertise</div>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '9.5pt' }}>
            <tbody>
              {skills.map((s, i) => (
                <tr key={s.id || i} style={{ verticalAlign: 'top' }}>
                  <td style={{ width: '30%', fontWeight: '700', padding: '4px 0', color: '#0f172a' }}>{s.category}:</td>
                  <td style={{ width: '70%', padding: '4px 0', color: '#334155' }}>{s.items}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {projects && projects.length > 0 && (
        <div className="resume-section">
          <div className="resume-section-title">Key Projects</div>
          {projects.map((proj, i) => (
            <div key={proj.id || i} className="resume-item">
              <div className="resume-item-header">
                <span>{proj.name}</span>
                <span>{proj.role}</span>
              </div>
              {proj.link && (
                <div style={{ fontSize: '8.5pt', marginBottom: '2px' }}>
                  <a href={proj.link.startsWith('http') ? proj.link : `https://${proj.link}`} target="_blank" rel="noreferrer">{proj.link}</a>
                </div>
              )}
              {renderDescription(proj.description)}
              {proj.technologies && (
                <p style={{ fontSize: '8.5pt', color: '#64748b', marginTop: '4px' }}>
                  <strong>Tech Stack:</strong> {proj.technologies}
                </p>
              )}
            </div>
          ))}
        </div>
      )}

      {certifications && certifications.length > 0 && (
        <div className="resume-section">
          <div className="resume-section-title">Certifications</div>
          <ul style={{ margin: '4px 0 0 16px', padding: 0, fontSize: '9.5pt', color: '#334155' }}>
            {certifications.map((c, i) => (
              <li key={c.id || i} style={{ marginBottom: '3px' }}>
                <strong>{c.name}</strong> – {c.issuer} ({c.date})
                {c.link && <span> (<a href={c.link.startsWith('http') ? c.link : `https://${c.link}`} target="_blank" rel="noreferrer" style={{fontSize: '8.5pt'}}>Link</a>)</span>}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );

  // 2. MODERN TEMPLATE RENDERER
  const renderModern = () => (
    <div className="modern-template">
      <div className="resume-header">
        <div className="resume-name">{personalInfo.fullName || 'Your Name'}</div>
        <div className="resume-title">{personalInfo.title || 'Professional Title'}</div>
        <div className="resume-contact">
          {contactList.map((c, i) => (
            <React.Fragment key={i}>
              {i > 0 && <span className="contact-separator">|</span>}
              <span className="contact-item">
                {c.href ? <a href={c.href} target="_blank" rel="noreferrer" style={{color: 'inherit'}}>{c.val}</a> : c.val}
              </span>
            </React.Fragment>
          ))}
        </div>
      </div>

      {summary && (
        <div className="resume-section">
          <div className="resume-section-title">Professional Summary</div>
          <p className="resume-item-desc">{summary}</p>
        </div>
      )}

      {experience && experience.length > 0 && (
        <div className="resume-section">
          <div className="resume-section-title">Experience</div>
          {experience.map((exp, i) => (
            <div key={exp.id || i} className="resume-item" style={{ marginBottom: '14px' }}>
              <div className="resume-item-header">
                <span style={{ fontSize: '11pt', color: 'var(--accent)' }}>{exp.role}</span>
                <span style={{ fontSize: '9.5pt', fontWeight: '500' }}>{exp.startDate} – {exp.endDate}</span>
              </div>
              <div className="resume-item-sub" style={{ marginBottom: '4px', fontWeight: '600', color: '#0f172a', fontStyle: 'normal' }}>
                <span>{exp.company}</span>
                <span style={{ fontWeight: '400', color: '#64748b' }}>{exp.location}</span>
              </div>
              {renderDescription(exp.description)}
            </div>
          ))}
        </div>
      )}

      {education && education.length > 0 && (
        <div className="resume-section">
          <div className="resume-section-title">Education</div>
          {education.map((edu, i) => (
            <div key={edu.id || i} className="resume-item" style={{ marginBottom: '10px' }}>
              <div className="resume-item-header">
                <span style={{ fontSize: '11pt', color: '#0f172a' }}>{edu.degree} {edu.fieldOfStudy ? `in ${edu.fieldOfStudy}` : ''}</span>
                <span style={{ fontSize: '9.5pt', fontWeight: '500' }}>{edu.startDate} – {edu.endDate}</span>
              </div>
              <div className="resume-item-sub" style={{ marginBottom: '4px', fontWeight: '500', fontStyle: 'normal' }}>
                <span>{edu.school}</span>
                <span style={{ fontWeight: '400', color: '#64748b' }}>{edu.location}</span>
              </div>
              {edu.description && <p className="resume-item-desc" style={{fontSize: '9pt', color: '#64748b'}}>{edu.description}</p>}
            </div>
          ))}
        </div>
      )}

      {skills && skills.length > 0 && (
        <div className="resume-section">
          <div className="resume-section-title">Skills Overview</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '9.5pt' }}>
            {skills.map((s, i) => (
              <div key={s.id || i} style={{ display: 'grid', gridTemplateColumns: '150px 1fr', gap: '10px' }}>
                <span style={{ fontWeight: '600', color: '#0f172a' }}>{s.category}</span>
                <span style={{ color: '#334155' }}>{s.items}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {projects && projects.length > 0 && (
        <div className="resume-section">
          <div className="resume-section-title">Featured Projects</div>
          {projects.map((proj, i) => (
            <div key={proj.id || i} className="resume-item" style={{ marginBottom: '12px' }}>
              <div className="resume-item-header">
                <span style={{ fontSize: '11pt', color: '#0f172a' }}>{proj.name}</span>
                <span style={{ fontSize: '9.5pt', color: 'var(--accent)' }}>{proj.role}</span>
              </div>
              {proj.link && (
                <div style={{ fontSize: '8.5pt', marginBottom: '4px' }}>
                  <a href={proj.link.startsWith('http') ? proj.link : `https://${proj.link}`} target="_blank" rel="noreferrer">{proj.link}</a>
                </div>
              )}
              {renderDescription(proj.description)}
              {proj.technologies && (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px', marginTop: '6px' }}>
                  {proj.technologies.split(',').map((t, idx) => (
                    <span key={idx} style={{
                      backgroundColor: '#f1f5f9',
                      color: '#475569',
                      fontSize: '8pt',
                      padding: '1px 8px',
                      borderRadius: '10px',
                      border: '1px solid #e2e8f0'
                    }}>{t.trim()}</span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {certifications && certifications.length > 0 && (
        <div className="resume-section">
          <div className="resume-section-title">Certifications</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '8px', fontSize: '9.5pt' }}>
            {certifications.map((c, i) => (
              <div key={c.id || i} style={{ borderLeft: '2px solid var(--accent)', paddingLeft: '8px' }}>
                <div style={{ fontWeight: '600', color: '#0f172a' }}>{c.name}</div>
                <div style={{ fontSize: '8.5pt', color: '#64748b' }}>{c.issuer} – {c.date}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );

  // 3. MINIMALIST TEMPLATE RENDERER
  const renderMinimal = () => (
    <div className="minimal-template">
      <div className="resume-header">
        <div>
          <div className="resume-name">{personalInfo.fullName || 'Your Name'}</div>
          <div className="resume-title">{personalInfo.title || 'Professional Title'}</div>
        </div>
        <div className="resume-contact">
          {contactList.map((c, i) => (
            <span key={i}>
              {c.href ? <a href={c.href} target="_blank" rel="noreferrer" style={{color: 'inherit'}}>{c.val}</a> : c.val}
            </span>
          ))}
        </div>
      </div>

      {summary && (
        <div className="resume-section" style={{marginBottom: '15px'}}>
          <p className="resume-item-desc" style={{lineHeight: '1.5', fontSize: '9.5pt'}}>{summary}</p>
        </div>
      )}

      {experience && experience.length > 0 && (
        <div className="resume-section">
          <div className="resume-section-title">Experience</div>
          {experience.map((exp, i) => (
            <div key={exp.id || i} className="resume-item" style={{ marginBottom: '12px' }}>
              <div className="resume-item-header" style={{fontSize: '10pt'}}>
                <span style={{fontWeight: '700'}}>{exp.role} — {exp.company}</span>
                <span style={{fontWeight: '400', fontSize: '9pt'}}>{exp.startDate} – {exp.endDate}</span>
              </div>
              <div style={{fontSize: '8.5pt', color: '#64748b', fontStyle: 'italic', marginBottom: '2px'}}>{exp.location}</div>
              {renderDescription(exp.description)}
            </div>
          ))}
        </div>
      )}

      {education && education.length > 0 && (
        <div className="resume-section">
          <div className="resume-section-title">Education</div>
          {education.map((edu, i) => (
            <div key={edu.id || i} className="resume-item" style={{ marginBottom: '8px' }}>
              <div className="resume-item-header" style={{fontSize: '10pt'}}>
                <span style={{fontWeight: '700'}}>{edu.degree} {edu.fieldOfStudy ? `in ${edu.fieldOfStudy}` : ''}</span>
                <span style={{fontWeight: '400', fontSize: '9pt'}}>{edu.startDate} – {edu.endDate}</span>
              </div>
              <div style={{fontSize: '8.5pt', color: '#64748b'}}>{edu.school}, {edu.location}</div>
            </div>
          ))}
        </div>
      )}

      {skills && skills.length > 0 && (
        <div className="resume-section">
          <div className="resume-section-title">Skills</div>
          <div style={{ fontSize: '9.5pt', color: '#334155' }}>
            {skills.map((s, i) => (
              <div key={s.id || i} style={{ marginBottom: '4px' }}>
                <strong>{s.category}:</strong> {s.items}
              </div>
            ))}
          </div>
        </div>
      )}

      {projects && projects.length > 0 && (
        <div className="resume-section">
          <div className="resume-section-title">Projects</div>
          {projects.map((proj, i) => (
            <div key={proj.id || i} className="resume-item" style={{ marginBottom: '10px' }}>
              <div className="resume-item-header" style={{fontSize: '10pt'}}>
                <span style={{fontWeight: '700'}}>{proj.name}</span>
                <span style={{fontWeight: '400', fontSize: '9pt'}}>{proj.role}</span>
              </div>
              {renderDescription(proj.description)}
            </div>
          ))}
        </div>
      )}

      {certifications && certifications.length > 0 && (
        <div className="resume-section">
          <div className="resume-section-title">Certifications</div>
          <div style={{ fontSize: '9.5pt', color: '#334155' }}>
            {certifications.map((c, i) => (
              <div key={c.id || i} style={{ marginBottom: '3px' }}>
                {c.name} — {c.issuer} ({c.date})
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );

  // 4. EXECUTIVE TWO-COLUMN SIDEBAR TEMPLATE RENDERER
  const renderSidebar = () => (
    <div className="sidebar-template">
      <div className="resume-header">
        <div className="resume-name">{personalInfo.fullName || 'Your Name'}</div>
        <div className="resume-title">{personalInfo.title || 'Professional Title'}</div>
      </div>

      <div className="resume-canvas-grid">
        {/* Main Column */}
        <div>
          {summary && (
            <div className="resume-section">
              <div className="resume-section-title">Professional Summary</div>
              <p className="resume-item-desc" style={{lineHeight: '1.45'}}>{summary}</p>
            </div>
          )}

          {experience && experience.length > 0 && (
            <div className="resume-section">
              <div className="resume-section-title">Work Experience</div>
              {experience.map((exp, i) => (
                <div key={exp.id || i} className="resume-item" style={{ marginBottom: '14px' }}>
                  <div className="resume-item-header">
                    <span style={{ color: '#0f172a', fontWeight: '700' }}>{exp.role}</span>
                    <span style={{ fontSize: '9pt', color: '#475569' }}>{exp.startDate} – {exp.endDate}</span>
                  </div>
                  <div className="resume-item-sub" style={{ fontStyle: 'normal', color: 'var(--accent)', fontWeight: '600' }}>
                    <span>{exp.company}</span>
                    <span style={{ fontWeight: '400', color: '#64748b' }}>{exp.location}</span>
                  </div>
                  {renderDescription(exp.description)}
                </div>
              ))}
            </div>
          )}

          {projects && projects.length > 0 && (
            <div className="resume-section">
              <div className="resume-section-title">Projects</div>
              {projects.map((proj, i) => (
                <div key={proj.id || i} className="resume-item" style={{ marginBottom: '12px' }}>
                  <div className="resume-item-header">
                    <span style={{ fontWeight: '700', color: '#0f172a' }}>{proj.name}</span>
                    <span style={{ fontSize: '9pt', color: '#475569' }}>{proj.role}</span>
                  </div>
                  {renderDescription(proj.description)}
                  {proj.technologies && (
                    <p style={{ fontSize: '8.5pt', color: '#64748b', marginTop: '3px' }}>
                      <strong>Stack:</strong> {proj.technologies}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Sidebar Column */}
        <div>
          <div className="sidebar-section">
            <div className="sidebar-contact">
              <div style={{ borderBottom: '1px solid var(--border)', paddingBottom: '6px', fontWeight: '700', textTransform: 'uppercase', fontSize: '9pt', letterSpacing: '0.5px' }}>Contact</div>
              {contactList.map((c, i) => (
                <div key={i} style={{ marginTop: '4px' }}>
                  <strong>{c.label}:</strong>
                  <div style={{ fontSize: '8.5pt', color: '#475569', marginTop: '1px' }}>
                    {c.href ? <a href={c.href} target="_blank" rel="noreferrer" style={{color: 'inherit'}}>{c.val}</a> : c.val}
                  </div>
                </div>
              ))}
            </div>

            {skills && skills.length > 0 && (
              <div>
                <div style={{ borderBottom: '1px solid var(--border)', paddingBottom: '6px', fontWeight: '700', textTransform: 'uppercase', fontSize: '9pt', letterSpacing: '0.5px', marginBottom: '8px' }}>Skills</div>
                {skills.map((s, i) => (
                  <div key={s.id || i} className="sidebar-skills-cat">
                    <div className="sidebar-skills-cat-title">{s.category}</div>
                    <div className="sidebar-skills-items">{s.items}</div>
                  </div>
                ))}
              </div>
            )}

            {education && education.length > 0 && (
              <div>
                <div style={{ borderBottom: '1px solid var(--border)', paddingBottom: '6px', fontWeight: '700', textTransform: 'uppercase', fontSize: '9pt', letterSpacing: '0.5px', marginBottom: '8px' }}>Education</div>
                {education.map((edu, i) => (
                  <div key={edu.id || i} style={{ marginBottom: '8px', fontSize: '8.5pt' }}>
                    <div style={{ fontWeight: '700', color: '#0f172a' }}>{edu.degree}</div>
                    <div style={{ fontStyle: 'italic', color: '#475569' }}>{edu.school}</div>
                    <div style={{ color: '#64748b' }}>{edu.startDate} – {edu.endDate}</div>
                  </div>
                ))}
              </div>
            )}

            {certifications && certifications.length > 0 && (
              <div>
                <div style={{ borderBottom: '1px solid var(--border)', paddingBottom: '6px', fontWeight: '700', textTransform: 'uppercase', fontSize: '9pt', letterSpacing: '0.5px', marginBottom: '8px' }}>Certifications</div>
                {certifications.map((c, i) => (
                  <div key={c.id || i} style={{ marginBottom: '6px', fontSize: '8.5pt' }}>
                    <div style={{ fontWeight: '600', color: '#0f172a' }}>{c.name}</div>
                    <div style={{ color: '#64748b' }}>{c.issuer} ({c.date})</div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );

  const getTemplateRenderer = () => {
    switch (selectedTemplate) {
      case 'classic': return renderClassic();
      case 'modern': return renderModern();
      case 'minimal': return renderMinimal();
      case 'sidebar': return renderSidebar();
      default: return renderClassic();
    }
  };

  return (
    <div className="preview-container" ref={containerRef}>
      <div
        className={`resume-paper font-${fontFamily} spacing-${lineSpacing}`}
        style={styleVariables}
      >
        {getTemplateRenderer()}
      </div>
    </div>
  );
}
