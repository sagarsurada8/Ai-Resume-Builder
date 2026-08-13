import React, { useState, useEffect } from 'react';
import { generateAISuggestion } from '../utils/gemini';

export default function AIPanel({
  isOpen,
  onClose,
  apiKey,
  setApiKey,
  resumeData,
  onUpdateSummary
}) {
  const [activeTab, setActiveTab] = useState('grade'); // 'grade' | 'bullet' | 'tailor'
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Score State
  const [scoreData, setScoreData] = useState(null);

  // Bullet Optimizer State
  const [weakBullet, setWeakBullet] = useState('');
  const [optimizedBullet, setOptimizedBullet] = useState('');

  // Tailor State
  const [jobDescription, setJobDescription] = useState('');
  const [tailorResult, setTailorResult] = useState(null);

  // Re-run grading if the resume details change significantly (auto-assessment mock if not fetched yet)
  useEffect(() => {
    if (!scoreData && resumeData) {
      // Initialize with default mock evaluation so the user is immediately greeted with info
      handleGradeResume(true); 
    }
  }, [resumeData]);

  const handleGradeResume = async (isInit = false) => {
    setLoading(true);
    setError(null);
    try {
      const prompt = `Grade my resume details: ${JSON.stringify(resumeData)}`;
      const result = await generateAISuggestion(apiKey, prompt, 'grade_resume', resumeData);
      setScoreData(result);
    } catch (err) {
      console.error(err);
      if (!isInit) setError("Failed to grade resume. Please check your API key or network connection.");
    } finally {
      setLoading(false);
    }
  };

  const handleOptimizeBullet = async () => {
    if (!weakBullet.trim()) {
      alert("Please write a draft bullet point first.");
      return;
    }
    setLoading(true);
    setError(null);
    setOptimizedBullet('');
    try {
      const prompt = `Improve this bullet point or experience description: ${weakBullet}`;
      const result = await generateAISuggestion(apiKey, prompt, 'improve_bullet');
      setOptimizedBullet(result);
    } catch (err) {
      console.error(err);
      setError("Failed to optimize bullet point. Please check your API key or try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleTailorResume = async () => {
    if (!jobDescription.trim()) {
      alert("Please paste a target job description first.");
      return;
    }
    setLoading(true);
    setError(null);
    setTailorResult(null);
    try {
      const prompt = `Tailor my resume based on this job description: ${jobDescription}. Current Resume: ${JSON.stringify(resumeData)}`;
      const result = await generateAISuggestion(apiKey, prompt, 'tailor_resume', resumeData);
      setTailorResult(result);
    } catch (err) {
      console.error(err);
      setError("Failed to tailor resume. Please check your API key or try again.");
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    alert("Copied to clipboard!");
  };

  return (
    <div className={`ai-panel ${isOpen ? 'open' : ''} no-print`}>
      <div className="ai-panel-header">
        <div className="ai-panel-title">
          <span className="sparkle-icon">✨</span>
          <h3>AI Resume Coach</h3>
        </div>
        <button className="ai-panel-close" onClick={onClose} title="Hide AI Assistant">
          ✕
        </button>
      </div>

      <div className="ai-panel-content">
        {/* API Key Status Indicator */}
        <div className="api-key-banner">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontWeight: '600' }}>AI Processor Status</span>
            <span className={`api-status-badge ${apiKey ? 'api-status-active' : 'api-status-mock'}`}>
              {apiKey ? 'Live Gemini 2.5' : 'Simulated AI'}
            </span>
          </div>
          <p style={{ fontSize: '11px', color: 'var(--text)' }}>
            {!apiKey ? (
              <span>
                Using local resume rules. Enter a{' '}
                <a href="https://aistudio.google.com/" target="_blank" rel="noreferrer" style={{ textDecoration: 'underline' }}>
                  free Gemini API key
                </a>{' '}
                in the top bar for bespoke industry optimizations.
              </span>
            ) : (
              'Connected directly to Google Gemini. Your key is saved locally.'
            )}
          </p>
        </div>

        {/* Tab Buttons */}
        <div className="tab-buttons" style={{ display: 'flex', paddingBottom: '2px' }}>
          <button
            className={`ai-tab-button ${activeTab === 'grade' ? 'active' : ''}`}
            onClick={() => setActiveTab('grade')}
          >
            ATS Audit
          </button>
          <button
            className={`ai-tab-button ${activeTab === 'bullet' ? 'active' : ''}`}
            onClick={() => setActiveTab('bullet')}
          >
            Bullet Writer
          </button>
          <button
            className={`ai-tab-button ${activeTab === 'tailor' ? 'active' : ''}`}
            onClick={() => setActiveTab('tailor')}
          >
            Job Tailor
          </button>
        </div>

        {/* Loader Overlay */}
        {loading && (
          <div className="ai-loading-overlay">
            <div className="spinner"></div>
            <p style={{ fontSize: '13px', fontStyle: 'italic' }}>AI is analyzing data...</p>
          </div>
        )}

        {/* Error Notice */}
        {error && !loading && (
          <div style={{ padding: '12px', borderRadius: '6px', backgroundColor: 'var(--danger-bg)', color: 'var(--danger)', fontSize: '12px' }}>
            {error}
          </div>
        )}

        {/* TAB CONTENT: GRADE */}
        {activeTab === 'grade' && !loading && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {scoreData && (
              <>
                <div className="ai-score-card">
                  <div className="score-circle">{scoreData.score}</div>
                  <div>
                    <div className="score-label">Resume Grade: {scoreData.score >= 80 ? 'Excellent' : scoreData.score >= 60 ? 'Good' : 'Needs Work'}</div>
                    <p style={{ fontSize: '11px', color: 'var(--text)', marginTop: '4px' }}>Reviewed against standard ATS keywords & structure</p>
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {scoreData.strengths && scoreData.strengths.length > 0 && (
                    <div>
                      <h5 style={{ fontSize: '12px', fontWeight: '700', color: 'var(--success)' }}>Strengths</h5>
                      <ul className="feedback-list strengths">
                        {scoreData.strengths.map((str, idx) => (
                          <li key={idx}>{str}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {scoreData.feedback && scoreData.feedback.length > 0 && (
                    <div>
                      <h5 style={{ fontSize: '12px', fontWeight: '700', color: '#f59e0b' }}>Recommendations</h5>
                      <ul className="feedback-list improvements">
                        {scoreData.feedback.map((f, idx) => (
                          <li key={idx}>{f}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </>
            )}
            <button className="btn btn-primary btn-sm" onClick={() => handleGradeResume(false)}>
              🔄 Re-Audit Resume
            </button>
          </div>
        )}

        {/* TAB CONTENT: BULLET WRITER */}
        {activeTab === 'bullet' && !loading && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div className="form-input-group">
              <label style={{ fontSize: '12px', fontWeight: '600' }}>Paste a weak or draft bullet point</label>
              <textarea
                className="form-control"
                placeholder="e.g. I was responsible for fixing bugs and writing code in React."
                value={weakBullet}
                onChange={(e) => setWeakBullet(e.target.value)}
                style={{ minHeight: '80px', fontSize: '13px' }}
              />
            </div>
            
            <button className="btn btn-primary btn-sm" onClick={handleOptimizeBullet}>
              🚀 Optimize with AI (STAR Method)
            </button>

            {optimizedBullet && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '8px' }}>
                <label style={{ fontSize: '12px', fontWeight: '600' }}>Optimized Output</label>
                <div className="ai-output-container">
                  {optimizedBullet}
                </div>
                <div style={{ display: 'flex', gap: '10px' }}>
                  <button className="btn btn-secondary btn-sm" onClick={() => copyToClipboard(optimizedBullet)}>
                    📋 Copy Text
                  </button>
                  <p style={{ fontSize: '11px', color: 'var(--text)', display: 'flex', alignItems: 'center' }}>
                    Tip: Paste this directly into your Work Experience list.
                  </p>
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB CONTENT: JOB TAILOR */}
        {activeTab === 'tailor' && !loading && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div className="form-input-group">
              <label style={{ fontSize: '12px', fontWeight: '600' }}>Paste the Target Job Description</label>
              <textarea
                className="form-control"
                placeholder="Paste the requirements, tech stack, and duties here..."
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
                style={{ minHeight: '100px', fontSize: '13px' }}
              />
            </div>

            <button className="btn btn-primary btn-sm" onClick={handleTailorResume}>
              🎯 Match & Tailor
            </button>

            {tailorResult && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginTop: '8px' }}>
                {tailorResult.keywordSuggestions && tailorResult.keywordSuggestions.length > 0 && (
                  <div>
                    <label style={{ fontSize: '12px', fontWeight: '700', color: 'var(--text-heading)' }}>Recommended Keywords to Add</label>
                    <div className="skills-tags-container" style={{ marginTop: '6px' }}>
                      {tailorResult.keywordSuggestions.map((kw, i) => (
                        <span key={i} className="skill-tag" style={{ border: 'none', padding: '3px 8px', fontSize: '11px' }}>
                          + {kw}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {tailorResult.tailoredSummary && (
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                      <label style={{ fontSize: '12px', fontWeight: '700', color: 'var(--text-heading)' }}>Suggested Summary</label>
                      <button 
                        className="btn btn-secondary btn-sm" 
                        style={{ padding: '2px 8px', fontSize: '11px' }}
                        onClick={() => {
                          onUpdateSummary(tailorResult.tailoredSummary);
                          alert("Summary updated in your editor!");
                        }}
                      >
                        Apply to Editor
                      </button>
                    </div>
                    <div className="ai-output-container">
                      {tailorResult.tailoredSummary}
                    </div>
                  </div>
                )}

                {tailorResult.roleAlignmentAdvice && tailorResult.roleAlignmentAdvice.length > 0 && (
                  <div>
                    <label style={{ fontSize: '12px', fontWeight: '700', color: 'var(--text-heading)' }}>Experience Bullet Recommendations</label>
                    <ul className="feedback-list improvements" style={{ marginTop: '6px' }}>
                      {tailorResult.roleAlignmentAdvice.map((adv, i) => (
                        <li key={i}>{adv}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
