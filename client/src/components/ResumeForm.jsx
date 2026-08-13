import React, { useState } from 'react';

export default function ResumeForm({
  resumeData,
  onChangePersonalInfo,
  onChangeSummary,
  onAddExperience,
  onChangeExperience,
  onRemoveExperience,
  onAddEducation,
  onChangeEducation,
  onRemoveEducation,
  onAddSkill,
  onChangeSkill,
  onRemoveSkill,
  onAddProject,
  onChangeProject,
  onRemoveProject,
  onAddCertification,
  onChangeCertification,
  onRemoveCertification,
  triggerAIEnhance
}) {
  const [activeSection, setActiveSection] = useState('personal');

  const toggleSection = (section) => {
    setActiveSection(activeSection === section ? '' : section);
  };

  const handleAIEnhanceSummary = () => {
    if (!resumeData.summary) {
      alert("Please write a draft summary first, then use AI to improve it.");
      return;
    }
    triggerAIEnhance('improve_summary', resumeData.summary, (improvedText) => {
      onChangeSummary(improvedText);
    });
  };

  const handleAIEnhanceExperience = (index, currentText) => {
    if (!currentText) {
      alert("Please write a draft of the work experience details/bullet points first.");
      return;
    }
    triggerAIEnhance('improve_bullet', currentText, (improvedText) => {
      onChangeExperience(index, 'description', improvedText);
    });
  };

  const handleAIEnhanceProject = (index, currentText) => {
    if (!currentText) {
      alert("Please write a draft of the project description first.");
      return;
    }
    triggerAIEnhance('improve_bullet', currentText, (improvedText) => {
      onChangeProject(index, 'description', improvedText);
    });
  };

  return (
    <>
      {/* 1. PERSONAL INFO SECTION */}
      <div className={`form-section ${activeSection === 'personal' ? 'open active-section' : ''}`}>
        <div className="form-section-header" onClick={() => toggleSection('personal')}>
          <div className="section-title">
            <span className="section-icon">👤</span>
            <span>Personal Details</span>
          </div>
          <span className="section-arrow">▼</span>
        </div>
        {activeSection === 'personal' && (
          <div className="form-section-content">
            <div className="form-grid">
              <div className="form-input-group form-group-full">
                <label>Full Name</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="John Doe"
                  value={resumeData.personalInfo.fullName || ''}
                  onChange={(e) => onChangePersonalInfo('fullName', e.target.value)}
                />
              </div>
              <div className="form-input-group form-group-full">
                <label>Professional Title</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Senior Software Architect"
                  value={resumeData.personalInfo.title || ''}
                  onChange={(e) => onChangePersonalInfo('title', e.target.value)}
                />
              </div>
              <div className="form-input-group">
                <label>Email</label>
                <input
                  type="email"
                  className="form-control"
                  placeholder="john.doe@email.com"
                  value={resumeData.personalInfo.email || ''}
                  onChange={(e) => onChangePersonalInfo('email', e.target.value)}
                />
              </div>
              <div className="form-input-group">
                <label>Phone</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="+1 (555) 000-0000"
                  value={resumeData.personalInfo.phone || ''}
                  onChange={(e) => onChangePersonalInfo('phone', e.target.value)}
                />
              </div>
              <div className="form-input-group">
                <label>Location</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="New York, NY"
                  value={resumeData.personalInfo.location || ''}
                  onChange={(e) => onChangePersonalInfo('location', e.target.value)}
                />
              </div>
              <div className="form-input-group">
                <label>Website</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="johndoe.com"
                  value={resumeData.personalInfo.website || ''}
                  onChange={(e) => onChangePersonalInfo('website', e.target.value)}
                />
              </div>
              <div className="form-input-group">
                <label>GitHub Link</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="github.com/johndoe"
                  value={resumeData.personalInfo.github || ''}
                  onChange={(e) => onChangePersonalInfo('github', e.target.value)}
                />
              </div>
              <div className="form-input-group">
                <label>LinkedIn Link</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="linkedin.com/in/johndoe"
                  value={resumeData.personalInfo.linkedin || ''}
                  onChange={(e) => onChangePersonalInfo('linkedin', e.target.value)}
                />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* 2. PROFESSIONAL SUMMARY SECTION */}
      <div className={`form-section ${activeSection === 'summary' ? 'open active-section' : ''}`}>
        <div className="form-section-header" onClick={() => toggleSection('summary')}>
          <div className="section-title">
            <span className="section-icon">✍</span>
            <span>Professional Summary</span>
          </div>
          <span className="section-arrow">▼</span>
        </div>
        {activeSection === 'summary' && (
          <div className="form-section-content">
            <div className="form-input-group">
              <label>Summary Draft</label>
              <textarea
                className="form-control"
                placeholder="Brief summary of your professional milestones..."
                value={resumeData.summary || ''}
                onChange={(e) => onChangeSummary(e.target.value)}
              />
            </div>
            <button
              type="button"
              className="btn btn-secondary btn-sm btn-block"
              onClick={handleAIEnhanceSummary}
              style={{ display: 'flex', gap: '8px', alignSelf: 'flex-start' }}
            >
              <span>✨</span> Improve Summary with AI
            </button>
          </div>
        )}
      </div>

      {/* 3. WORK EXPERIENCE SECTION */}
      <div className={`form-section ${activeSection === 'experience' ? 'open active-section' : ''}`}>
        <div className="form-section-header" onClick={() => toggleSection('experience')}>
          <div className="section-title">
            <span className="section-icon">💼</span>
            <span>Work Experience</span>
          </div>
          <span className="section-arrow">▼</span>
        </div>
        {activeSection === 'experience' && (
          <div className="form-section-content">
            {(resumeData.experience || []).map((exp, idx) => (
              <div key={exp.id || idx} className="repeating-item">
                <div className="item-header">
                  <span>Job Role #{idx + 1}</span>
                  <button className="remove-btn" onClick={() => onRemoveExperience(idx)} title="Remove entry">
                    ✕
                  </button>
                </div>
                <div className="form-grid">
                  <div className="form-input-group">
                    <label>Company</label>
                    <input
                      type="text"
                      className="form-control"
                      value={exp.company || ''}
                      onChange={(e) => onChangeExperience(idx, 'company', e.target.value)}
                    />
                  </div>
                  <div className="form-input-group">
                    <label>Role</label>
                    <input
                      type="text"
                      className="form-control"
                      value={exp.role || ''}
                      onChange={(e) => onChangeExperience(idx, 'role', e.target.value)}
                    />
                  </div>
                  <div className="form-input-group">
                    <label>Start Date</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="e.g. 2021-04"
                      value={exp.startDate || ''}
                      onChange={(e) => onChangeExperience(idx, 'startDate', e.target.value)}
                    />
                  </div>
                  <div className="form-input-group">
                    <label>End Date</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="e.g. Present or 2023-12"
                      value={exp.endDate || ''}
                      onChange={(e) => onChangeExperience(idx, 'endDate', e.target.value)}
                    />
                  </div>
                  <div className="form-input-group form-group-full">
                    <label>Location</label>
                    <input
                      type="text"
                      className="form-control"
                      value={exp.location || ''}
                      onChange={(e) => onChangeExperience(idx, 'location', e.target.value)}
                    />
                  </div>
                  <div className="form-input-group form-group-full">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <label>Responsibilities (Bullet Points)</label>
                      <button
                        type="button"
                        className="btn btn-secondary btn-sm"
                        style={{ padding: '2px 8px', fontSize: '11px' }}
                        onClick={() => handleAIEnhanceExperience(idx, exp.description)}
                      >
                        ✨ AI Enhance
                      </button>
                    </div>
                    <textarea
                      className="form-control"
                      placeholder="Use • character to split bullet points..."
                      value={exp.description || ''}
                      onChange={(e) => onChangeExperience(idx, 'description', e.target.value)}
                    />
                  </div>
                </div>
              </div>
            ))}
            <button className="btn btn-secondary btn-sm" onClick={onAddExperience}>
              + Add Experience
            </button>
          </div>
        )}
      </div>

      {/* 4. EDUCATION SECTION */}
      <div className={`form-section ${activeSection === 'education' ? 'open active-section' : ''}`}>
        <div className="form-section-header" onClick={() => toggleSection('education')}>
          <div className="section-title">
            <span className="section-icon">🎓</span>
            <span>Education</span>
          </div>
          <span className="section-arrow">▼</span>
        </div>
        {activeSection === 'education' && (
          <div className="form-section-content">
            {(resumeData.education || []).map((edu, idx) => (
              <div key={edu.id || idx} className="repeating-item">
                <div className="item-header">
                  <span>Education #{idx + 1}</span>
                  <button className="remove-btn" onClick={() => onRemoveEducation(idx)} title="Remove entry">
                    ✕
                  </button>
                </div>
                <div className="form-grid">
                  <div className="form-input-group">
                    <label>School / University</label>
                    <input
                      type="text"
                      className="form-control"
                      value={edu.school || ''}
                      onChange={(e) => onChangeEducation(idx, 'school', e.target.value)}
                    />
                  </div>
                  <div className="form-input-group">
                    <label>Degree</label>
                    <input
                      type="text"
                      className="form-control"
                      value={edu.degree || ''}
                      onChange={(e) => onChangeEducation(idx, 'degree', e.target.value)}
                    />
                  </div>
                  <div className="form-input-group">
                    <label>Field of Study</label>
                    <input
                      type="text"
                      className="form-control"
                      value={edu.fieldOfStudy || ''}
                      onChange={(e) => onChangeEducation(idx, 'fieldOfStudy', e.target.value)}
                    />
                  </div>
                  <div className="form-input-group">
                    <label>Location</label>
                    <input
                      type="text"
                      className="form-control"
                      value={edu.location || ''}
                      onChange={(e) => onChangeEducation(idx, 'location', e.target.value)}
                    />
                  </div>
                  <div className="form-input-group">
                    <label>Start Date</label>
                    <input
                      type="text"
                      className="form-control"
                      value={edu.startDate || ''}
                      onChange={(e) => onChangeEducation(idx, 'startDate', e.target.value)}
                    />
                  </div>
                  <div className="form-input-group">
                    <label>End Date (or graduation)</label>
                    <input
                      type="text"
                      className="form-control"
                      value={edu.endDate || ''}
                      onChange={(e) => onChangeEducation(idx, 'endDate', e.target.value)}
                    />
                  </div>
                  <div className="form-input-group form-group-full">
                    <label>Honors / Achievements / GPA</label>
                    <textarea
                      className="form-control"
                      value={edu.description || ''}
                      onChange={(e) => onChangeEducation(idx, 'description', e.target.value)}
                    />
                  </div>
                </div>
              </div>
            ))}
            <button className="btn btn-secondary btn-sm" onClick={onAddEducation}>
              + Add Education
            </button>
          </div>
        )}
      </div>

      {/* 5. SKILLS SECTION */}
      <div className={`form-section ${activeSection === 'skills' ? 'open active-section' : ''}`}>
        <div className="form-section-header" onClick={() => toggleSection('skills')}>
          <div className="section-title">
            <span className="section-icon">⚡</span>
            <span>Skills & Expertise</span>
          </div>
          <span className="section-arrow">▼</span>
        </div>
        {activeSection === 'skills' && (
          <div className="form-section-content">
            {(resumeData.skills || []).map((skill, idx) => (
              <div key={skill.id || idx} className="repeating-item">
                <div className="item-header">
                  <span>Skill Category #{idx + 1}</span>
                  <button className="remove-btn" onClick={() => onRemoveSkill(idx)} title="Remove entry">
                    ✕
                  </button>
                </div>
                <div className="form-grid">
                  <div className="form-input-group">
                    <label>Category Label</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="e.g. Languages, Core"
                      value={skill.category || ''}
                      onChange={(e) => onChangeSkill(idx, 'category', e.target.value)}
                    />
                  </div>
                  <div className="form-input-group form-group-full">
                    <label>Skill Items (Comma-separated)</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="JavaScript, Python, C++"
                      value={skill.items || ''}
                      onChange={(e) => onChangeSkill(idx, 'items', e.target.value)}
                    />
                  </div>
                </div>
              </div>
            ))}
            <button className="btn btn-secondary btn-sm" onClick={onAddSkill}>
              + Add Skill Category
            </button>
          </div>
        )}
      </div>

      {/* 6. PROJECTS SECTION */}
      <div className={`form-section ${activeSection === 'projects' ? 'open active-section' : ''}`}>
        <div className="form-section-header" onClick={() => toggleSection('projects')}>
          <div className="section-title">
            <span className="section-icon">🛠</span>
            <span>Projects</span>
          </div>
          <span className="section-arrow">▼</span>
        </div>
        {activeSection === 'projects' && (
          <div className="form-section-content">
            {(resumeData.projects || []).map((proj, idx) => (
              <div key={proj.id || idx} className="repeating-item">
                <div className="item-header">
                  <span>Project #{idx + 1}</span>
                  <button className="remove-btn" onClick={() => onRemoveProject(idx)} title="Remove entry">
                    ✕
                  </button>
                </div>
                <div className="form-grid">
                  <div className="form-input-group">
                    <label>Project Name</label>
                    <input
                      type="text"
                      className="form-control"
                      value={proj.name || ''}
                      onChange={(e) => onChangeProject(idx, 'name', e.target.value)}
                    />
                  </div>
                  <div className="form-input-group">
                    <label>Role</label>
                    <input
                      type="text"
                      className="form-control"
                      value={proj.role || ''}
                      onChange={(e) => onChangeProject(idx, 'role', e.target.value)}
                    />
                  </div>
                  <div className="form-input-group">
                    <label>Project Link</label>
                    <input
                      type="text"
                      className="form-control"
                      value={proj.link || ''}
                      onChange={(e) => onChangeProject(idx, 'link', e.target.value)}
                    />
                  </div>
                  <div className="form-input-group">
                    <label>Technologies Used</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="React, AWS, Node.js"
                      value={proj.technologies || ''}
                      onChange={(e) => onChangeProject(idx, 'technologies', e.target.value)}
                    />
                  </div>
                  <div className="form-input-group form-group-full">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <label>Project Description</label>
                      <button
                        type="button"
                        className="btn btn-secondary btn-sm"
                        style={{ padding: '2px 8px', fontSize: '11px' }}
                        onClick={() => handleAIEnhanceProject(idx, proj.description)}
                      >
                        ✨ AI Enhance
                      </button>
                    </div>
                    <textarea
                      className="form-control"
                      value={proj.description || ''}
                      onChange={(e) => onChangeProject(idx, 'description', e.target.value)}
                    />
                  </div>
                </div>
              </div>
            ))}
            <button className="btn btn-secondary btn-sm" onClick={onAddProject}>
              + Add Project
            </button>
          </div>
        )}
      </div>

      {/* 7. CERTIFICATIONS SECTION */}
      <div className={`form-section ${activeSection === 'certifications' ? 'open active-section' : ''}`}>
        <div className="form-section-header" onClick={() => toggleSection('certifications')}>
          <div className="section-title">
            <span className="section-icon">📜</span>
            <span>Certifications</span>
          </div>
          <span className="section-arrow">▼</span>
        </div>
        {activeSection === 'certifications' && (
          <div className="form-section-content">
            {(resumeData.certifications || []).map((cert, idx) => (
              <div key={cert.id || idx} className="repeating-item">
                <div className="item-header">
                  <span>Certification #{idx + 1}</span>
                  <button className="remove-btn" onClick={() => onRemoveCertification(idx)} title="Remove entry">
                    ✕
                  </button>
                </div>
                <div className="form-grid">
                  <div className="form-input-group form-group-full">
                    <label>Certification Name</label>
                    <input
                      type="text"
                      className="form-control"
                      value={cert.name || ''}
                      onChange={(e) => onChangeCertification(idx, 'name', e.target.value)}
                    />
                  </div>
                  <div className="form-input-group">
                    <label>Issuer</label>
                    <input
                      type="text"
                      className="form-control"
                      value={cert.issuer || ''}
                      onChange={(e) => onChangeCertification(idx, 'issuer', e.target.value)}
                    />
                  </div>
                  <div className="form-input-group">
                    <label>Date Earned</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="e.g. 2023-11"
                      value={cert.date || ''}
                      onChange={(e) => onChangeCertification(idx, 'date', e.target.value)}
                    />
                  </div>
                  <div className="form-input-group form-group-full">
                    <label>Credential Link</label>
                    <input
                      type="text"
                      className="form-control"
                      value={cert.link || ''}
                      onChange={(e) => onChangeCertification(idx, 'link', e.target.value)}
                    />
                  </div>
                </div>
              </div>
            ))}
            <button className="btn btn-secondary btn-sm" onClick={onAddCertification}>
              + Add Certification
            </button>
          </div>
        )}
      </div>
    </>
  );
}
