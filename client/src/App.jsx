import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import ResumeForm from './components/ResumeForm';
import ResumePreview from './components/ResumePreview';
import AIPanel from './components/AIPanel';
import { sampleResume, emptyResume } from './utils/sampleData';
import { generateAISuggestion } from './utils/gemini';
import './App.css';

const DEFAULT_COLOR = '#6366f1';

export default function App() {
  // Theme state
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'light';
  });

  // Resume Data State
  const [resumeData, setResumeData] = useState(() => {
    const saved = localStorage.getItem('resume_data');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        return {
          ...emptyResume,
          ...parsed,
          personalInfo: { ...emptyResume.personalInfo, ...parsed.personalInfo },
          experience: parsed.experience || [],
          education: parsed.education || [],
          skills: parsed.skills || [],
          projects: parsed.projects || [],
          certifications: parsed.certifications || []
        };
      } catch (e) {
        return sampleResume;
      }
    }
    return sampleResume;
  });

  // Customizer styling states
  const [selectedTemplate, setSelectedTemplate] = useState('modern');
  const [accentColor, setAccentColor] = useState(DEFAULT_COLOR);
  const [fontFamily, setFontFamily] = useState('sans');
  const [lineSpacing, setLineSpacing] = useState('normal');

  // AI Panel states
  const [isAIPanelOpen, setIsAIPanelOpen] = useState(false);
  const [apiKey, setApiKey] = useState(() => {
    return localStorage.getItem('gemini_api_key') || '';
  });
  const [inlineAILoading, setInlineAILoading] = useState(false);

  // Sync theme with body element class
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark-theme');
    } else {
      root.classList.remove('dark-theme');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  // Sync resumeData changes with localStorage
  useEffect(() => {
    localStorage.setItem('resume_data', JSON.stringify(resumeData));
  }, [resumeData]);

  // Personal Info handlers
  const handleChangePersonalInfo = (field, value) => {
    setResumeData((prev) => ({
      ...prev,
      personalInfo: {
        ...prev.personalInfo,
        [field]: value
      }
    }));
  };

  // Summary handlers
  const handleChangeSummary = (value) => {
    setResumeData((prev) => ({
      ...prev,
      summary: value
    }));
  };

  // Work Experience handlers
  const handleAddExperience = () => {
    setResumeData((prev) => ({
      ...prev,
      experience: [
        ...prev.experience,
        {
          id: `exp-${Date.now()}`,
          company: '',
          role: '',
          location: '',
          startDate: '',
          endDate: '',
          description: ''
        }
      ]
    }));
  };

  const handleChangeExperience = (index, field, value) => {
    setResumeData((prev) => {
      const updated = [...prev.experience];
      updated[index] = { ...updated[index], [field]: value };
      return { ...prev, experience: updated };
    });
  };

  const handleRemoveExperience = (index) => {
    setResumeData((prev) => ({
      ...prev,
      experience: prev.experience.filter((_, idx) => idx !== index)
    }));
  };

  // Education handlers
  const handleAddEducation = () => {
    setResumeData((prev) => ({
      ...prev,
      education: [
        ...prev.education,
        {
          id: `edu-${Date.now()}`,
          school: '',
          degree: '',
          fieldOfStudy: '',
          location: '',
          startDate: '',
          endDate: '',
          description: ''
        }
      ]
    }));
  };

  const handleChangeEducation = (index, field, value) => {
    setResumeData((prev) => {
      const updated = [...prev.education];
      updated[index] = { ...updated[index], [field]: value };
      return { ...prev, education: updated };
    });
  };

  const handleRemoveEducation = (index) => {
    setResumeData((prev) => ({
      ...prev,
      education: prev.education.filter((_, idx) => idx !== index)
    }));
  };

  // Skills handlers
  const handleAddSkill = () => {
    setResumeData((prev) => ({
      ...prev,
      skills: [
        ...prev.skills,
        {
          id: `skill-${Date.now()}`,
          category: '',
          items: ''
        }
      ]
    }));
  };

  const handleChangeSkill = (index, field, value) => {
    setResumeData((prev) => {
      const updated = [...prev.skills];
      updated[index] = { ...updated[index], [field]: value };
      return { ...prev, skills: updated };
    });
  };

  const handleRemoveSkill = (index) => {
    setResumeData((prev) => ({
      ...prev,
      skills: prev.skills.filter((_, idx) => idx !== index)
    }));
  };

  // Projects handlers
  const handleAddProject = () => {
    setResumeData((prev) => ({
      ...prev,
      projects: [
        ...prev.projects,
        {
          id: `proj-${Date.now()}`,
          name: '',
          role: '',
          link: '',
          technologies: '',
          description: ''
        }
      ]
    }));
  };

  const handleChangeProject = (index, field, value) => {
    setResumeData((prev) => {
      const updated = [...prev.projects];
      updated[index] = { ...updated[index], [field]: value };
      return { ...prev, projects: updated };
    });
  };

  const handleRemoveProject = (index) => {
    setResumeData((prev) => ({
      ...prev,
      projects: prev.projects.filter((_, idx) => idx !== index)
    }));
  };

  // Certifications handlers
  const handleAddCertification = () => {
    setResumeData((prev) => ({
      ...prev,
      certifications: [
        ...prev.certifications,
        {
          id: `cert-${Date.now()}`,
          name: '',
          issuer: '',
          date: '',
          link: ''
        }
      ]
    }));
  };

  const handleChangeCertification = (index, field, value) => {
    setResumeData((prev) => {
      const updated = [...prev.certifications];
      updated[index] = { ...updated[index], [field]: value };
      return { ...prev, certifications: updated };
    });
  };

  const handleRemoveCertification = (index) => {
    setResumeData((prev) => ({
      ...prev,
      certifications: prev.certifications.filter((_, idx) => idx !== index)
    }));
  };

  // Global Actions
  const handleLoadSample = () => {
    if (window.confirm("Pre-load the editor with sample software engineer data? Your current unsaved content will be replaced.")) {
      setResumeData(sampleResume);
    }
  };

  const handleReset = () => {
    if (window.confirm("Are you sure you want to clear the editor? This deletes all current fields.")) {
      setResumeData(emptyResume);
    }
  };

  const handleImport = (newData) => {
    setResumeData(newData);
  };

  const handleExport = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(resumeData, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `resume_${resumeData.personalInfo.fullName.replace(/\s+/g, '_') || 'data'}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const handlePrint = () => {
    window.print();
  };

  // Inline AI Assistant execution
  const triggerAIEnhance = async (actionType, text, callback) => {
    setInlineAILoading(true);
    try {
      const promptText = actionType === 'improve_summary' 
        ? `Improve this professional summary: ${text}`
        : `Improve this bullet point or experience description: ${text}`;
      
      const result = await generateAISuggestion(apiKey, promptText, actionType, resumeData);
      callback(result);
    } catch (err) {
      console.error(err);
      alert("AI optimization request failed. Check API configuration or try again.");
    } finally {
      setInlineAILoading(false);
    }
  };

  // Theme presets for colors
  const accentColors = [
    '#6366f1', // Indigo
    '#3b82f6', // Blue
    '#0ea5e9', // Sky Blue
    '#10b981', // Emerald Green
    '#f59e0b', // Amber
    '#ec4899', // Pink
    '#0f172a', // Slate Black
  ];

  return (
    <div style={{ height: '100vh', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      <Header
        theme={theme}
        setTheme={setTheme}
        onLoadSample={handleLoadSample}
        onReset={handleReset}
        onImport={handleImport}
        onExport={handleExport}
        onPrint={handlePrint}
        toggleAIPanel={() => setIsAIPanelOpen(!isAIPanelOpen)}
        isAIPanelOpen={isAIPanelOpen}
        apiKey={apiKey}
        setApiKey={setApiKey}
      />

      {/* Inline AI processing banner */}
      {inlineAILoading && (
        <div style={{
          position: 'fixed',
          top: '80px',
          left: '50%',
          transform: 'translateX(-50%)',
          backgroundColor: 'var(--accent)',
          color: 'white',
          padding: '10px 24px',
          borderRadius: '24px',
          boxShadow: 'var(--card-shadow)',
          zIndex: 9999,
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          fontSize: '14px',
          fontWeight: '500'
        }}>
          <div className="spinner" style={{ width: '16px', height: '16px', borderWidth: '2px', borderTopColor: 'white' }}></div>
          <span>Writing professional optimizations...</span>
        </div>
      )}

      <div className="app-container">
        {/* Left Form Editor & Design Settings */}
        <div className="editor-sidebar no-print">
          {/* Design customizer panel */}
          <div className="settings-panel">
            <h4 style={{ fontSize: '13px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
              Design Customizer
            </h4>
            <div className="settings-grid">
              {/* Template Picker */}
              <div className="setting-group">
                <label>Template</label>
                <select
                  className="form-control"
                  value={selectedTemplate}
                  onChange={(e) => setSelectedTemplate(e.target.value)}
                  style={{ padding: '6px 10px', fontSize: '13px' }}
                >
                  <option value="modern">Modern Border</option>
                  <option value="classic">Classic Serif</option>
                  <option value="minimal">Minimalist Sleek</option>
                  <option value="sidebar">Executive Sidebar</option>
                </select>
              </div>

              {/* Typography Picker */}
              <div className="setting-group">
                <label>Font Family</label>
                <select
                  className="form-control"
                  value={fontFamily}
                  onChange={(e) => setFontFamily(e.target.value)}
                  style={{ padding: '6px 10px', fontSize: '13px' }}
                >
                  <option value="sans">Inter Sans</option>
                  <option value="serif">Merriweather</option>
                  <option value="display">Outfit Display</option>
                  <option value="mono">Fira Code</option>
                </select>
              </div>

              {/* Line Spacing */}
              <div className="setting-group">
                <label>Line Density</label>
                <select
                  className="form-control"
                  value={lineSpacing}
                  onChange={(e) => setLineSpacing(e.target.value)}
                  style={{ padding: '6px 10px', fontSize: '13px' }}
                >
                  <option value="compact">Compact</option>
                  <option value="normal">Normal</option>
                  <option value="relaxed">Relaxed</option>
                </select>
              </div>
            </div>

            {/* Color dot list picker */}
            <div className="setting-group">
              <label>Accent Color Theme</label>
              <div className="color-picker">
                {accentColors.map((color) => (
                  <button
                    key={color}
                    className={`color-dot ${accentColor === color ? 'active' : ''}`}
                    style={{ backgroundColor: color }}
                    onClick={() => setAccentColor(color)}
                    title={color}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Form input sections */}
          <ResumeForm
            resumeData={resumeData}
            onChangePersonalInfo={handleChangePersonalInfo}
            onChangeSummary={handleChangeSummary}
            onAddExperience={handleAddExperience}
            onChangeExperience={handleChangeExperience}
            onRemoveExperience={handleRemoveExperience}
            onAddEducation={handleAddEducation}
            onChangeEducation={handleChangeEducation}
            onRemoveEducation={handleRemoveEducation}
            onAddSkill={handleAddSkill}
            onChangeSkill={handleChangeSkill}
            onRemoveSkill={handleRemoveSkill}
            onAddProject={handleAddProject}
            onChangeProject={handleChangeProject}
            onRemoveProject={handleRemoveProject}
            onAddCertification={handleAddCertification}
            onChangeCertification={handleChangeCertification}
            onRemoveCertification={handleRemoveCertification}
            triggerAIEnhance={triggerAIEnhance}
          />
        </div>

        {/* Right Live Preview Canvas */}
        <ResumePreview
          resumeData={resumeData}
          selectedTemplate={selectedTemplate}
          accentColor={accentColor}
          fontFamily={fontFamily}
          lineSpacing={lineSpacing}
        />

        {/* Float Toggle AI Button */}
        <button
          className="floating-ai-toggle no-print"
          onClick={() => setIsAIPanelOpen(!isAIPanelOpen)}
          title="Open AI Panel Coach"
        >
          {isAIPanelOpen ? '✕' : '✨'}
        </button>

        {/* Slide-out AI Panel */}
        <AIPanel
          isOpen={isAIPanelOpen}
          onClose={() => setIsAIPanelOpen(false)}
          apiKey={apiKey}
          setApiKey={setApiKey}
          resumeData={resumeData}
          onUpdateSummary={handleChangeSummary}
        />
      </div>
    </div>
  );
}