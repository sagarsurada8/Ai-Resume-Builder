import React, { useState } from 'react';

export default function Header({
  theme,
  setTheme,
  onLoadSample,
  onReset,
  onImport,
  onExport,
  onPrint,
  toggleAIPanel,
  isAIPanelOpen,
  apiKey,
  setApiKey
}) {
  const [showKeyModal, setShowKeyModal] = useState(false);
  const [tempKey, setTempKey] = useState(apiKey || '');

  const handleSaveKey = () => {
    setApiKey(tempKey);
    localStorage.setItem('gemini_api_key', tempKey);
    setShowKeyModal(false);
  };

  const handleClearKey = () => {
    setTempKey('');
    setApiKey('');
    localStorage.removeItem('gemini_api_key');
    setShowKeyModal(false);
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const parsed = JSON.parse(event.target.result);
        onImport(parsed);
      } catch (err) {
        alert("Invalid JSON format. Please upload a valid exported resume JSON file.");
      }
    };
    reader.readAsText(file);
    e.target.value = ''; // Reset file input
  };

  return (
    <header className="app-header no-print">
      <div className="header-logo">
        <div className="logo-icon">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/>
          </svg>
        </div>
        <span className="logo-text">ResuAI</span>
      </div>

      <div className="header-actions">
        {/* Load Sample Data */}
        <button
          className="btn btn-secondary btn-sm"
          onClick={onLoadSample}
          title="Pre-populate editor with professional resume details"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{marginRight: '4px'}}>
            <rect width="18" height="18" x="3" y="3" rx="2" ry="2"/>
            <line x1="9" x2="15" y1="9" y2="9"/>
            <line x1="9" x2="15" y1="13" y2="13"/>
            <line x1="9" x2="13" y1="17" y2="17"/>
          </svg>
          Demo Data
        </button>

        {/* Import JSON */}
        <label className="btn btn-secondary btn-sm" style={{ cursor: 'pointer', margin: 0 }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{marginRight: '4px'}}>
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
            <polyline points="17 8 12 3 7 8"/>
            <line x1="12" x2="12" y1="3" y2="15"/>
          </svg>
          Import JSON
          <input
            type="file"
            accept=".json"
            onChange={handleFileChange}
            style={{ display: 'none' }}
          />
        </label>

        {/* Export JSON */}
        <button
          className="btn btn-secondary btn-sm"
          onClick={onExport}
          title="Save resume data as JSON backup"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{marginRight: '4px'}}>
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
            <polyline points="7 10 12 15 17 10"/>
            <line x1="12" x2="12" y1="15" y2="3"/>
          </svg>
          Export JSON
        </button>

        {/* Reset */}
        <button
          className="btn btn-danger btn-sm"
          onClick={onReset}
          title="Clear all inputs"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 6h18"/>
            <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/>
            <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>
          </svg>
        </button>

        {/* API Key Modal Config Toggle */}
        <button
          className={`btn btn-sm ${apiKey ? 'btn-primary' : 'btn-secondary'}`}
          onClick={() => {
            setTempKey(apiKey || '');
            setShowKeyModal(true);
          }}
          title="Set Google Gemini API Key"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{marginRight: apiKey ? '4px' : '0'}}>
            <path d="m21 2-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0 1.5 1.5M15.5 7.5 14 6" />
          </svg>
          {apiKey ? 'API Key Active' : 'Configure Key'}
        </button>

        {/* Theme Toggle */}
        <button
          className="theme-toggle-btn"
          onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
          title="Toggle Light/Dark Theme"
        >
          {theme === 'light' ? (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>
            </svg>
          ) : (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="4"/>
              <path d="M12 2v2"/>
              <path d="M12 20v2"/>
              <path d="m4.93 4.93 1.41 1.41"/>
              <path d="m17.66 17.66 1.41 1.41"/>
              <path d="M2 12h2"/>
              <path d="M20 12h2"/>
              <path d="m6.34 17.66-1.41 1.41"/>
              <path d="m19.07 4.93-1.41 1.41"/>
            </svg>
          )}
        </button>

        {/* AI Panel toggle */}
        <button
          className={`btn btn-sm ${isAIPanelOpen ? 'btn-primary' : 'btn-secondary'}`}
          onClick={toggleAIPanel}
          title="Open AI Assistant Panel"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{marginRight: '4px'}}>
            <path d="M12 3v18"/>
            <path d="m19 12-7-7-7 7"/>
          </svg>
          AI Coach
        </button>

        {/* Print PDF */}
        <button
          className="btn btn-primary btn-sm"
          onClick={onPrint}
          title="Print or export as PDF"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{marginRight: '4px'}}>
            <polyline points="6 9 6 2 18 2 18 9"/>
            <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/>
            <rect width="12" height="8" x="6" y="14"/>
          </svg>
          Export PDF
        </button>
      </div>

      {/* API Key Modal Dialog */}
      {showKeyModal && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.6)',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          zIndex: 1000,
        }}>
          <div style={{
            backgroundColor: 'var(--editor-bg)',
            border: '1px solid var(--border)',
            borderRadius: 'var(--radius-lg)',
            padding: '24px',
            width: '400px',
            maxWidth: '90%',
            boxShadow: 'var(--card-shadow)',
          }}>
            <h3 style={{ marginBottom: '12px' }}>Gemini API Settings</h3>
            <p style={{ fontSize: '13px', color: 'var(--text)', marginBottom: '16px', lineHeight: '1.4' }}>
              Paste your Gemini API key below to enable personalized AI feedback and content writing. Your key is stored locally in your browser cache.
            </p>
            <input
              type="password"
              className="form-control"
              placeholder="AIzaSy..."
              value={tempKey}
              onChange={(e) => setTempKey(e.target.value)}
              style={{ width: '100%', marginBottom: '20px' }}
            />
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
              <button className="btn btn-secondary btn-sm" onClick={() => setShowKeyModal(false)}>
                Cancel
              </button>
              {apiKey && (
                <button className="btn btn-danger btn-sm" onClick={handleClearKey}>
                  Clear Key
                </button>
              )}
              <button className="btn btn-primary btn-sm" onClick={handleSaveKey}>
                Save Key
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
