# AI Resume Builder 📝✨
A premium, recruiter-grade React application designed to help job seekers craft high-impact resumes, perform instant Applicant Tracking System (ATS) audits, and optimize career bullets using the power of Google Gemini.
---
## 🌟 Key Features
### 🎨 Design Customizer
* **Three Professional Templates**: Modern (with left accent border & timeline bullets), Classic (serif-heavy, centered layout), and Minimalist (sleek, sidebar-driven metadata).
* **Color Themes**: Select from rich corporate accent colors (Indigo, Cobalt, Teal, Emerald, Burgundy).
* **Line Density Slider**: Dynamically adjust vertical padding and line heights to fit all content on a single page or balance spacing across multiple pages.
### 🧠 AI Career Coach Drawer (Powered by Gemini)
* **ATS Audit Engine**: Analyzes your sections against corporate standards and generates an audit score (1–100) with a checklist of strengths and improvements.
* **STAR Bullet Writer**: Rewrites brief drafts of project or job descriptions into the structured **STAR** format (*Situation, Task, Action, Result*).
* **Job Tailoring Assistant**: Matches target job requirements against your resume text and flags missing keywords or skills.
### 📁 Data Integrity & Backups
* **Auto-Save**: Progress is automatically saved to browser LocalStorage in real time.
* **Self-Healing State Loader**: Safely merges older configurations with updated schemas, preventing crashes.
* **JSON Backups**: Export your resume configuration as a `.json` backup file and import it back on any device.
### 🖨️ Recruiter-Ready PDF Export
* High-performance `@media print` rules ensure that clicking the **Export PDF** button hides all editing panels and opens a browser print layout set up for clean, margin-perfect printing.
---
## 📂 Project Structure
```text
├── client/                 # React + Vite Frontend codebase
│   ├── src/
│   │   ├── components/     # UI components (Header, ResumeForm, ResumePreview, AIPanel)
│   │   ├── utils/          # Gemini API integrations and mock sample data
│   │   ├── App.jsx         # Main application controller & state manager
│   │   ├── index.css       # Design tokens, variables & resets
│   │   └── App.css         # Component-specific styles and page layouts
│   ├── package.json
│   └── vite.config.js
├── .gitignore              # Ignores local node_modules & build folders
└── README.md               # Root documentation
