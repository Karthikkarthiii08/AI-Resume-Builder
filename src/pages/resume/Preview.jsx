import React, { useState } from 'react';
import { useResumeStore } from '../../store/resumeStore';
import ResumeNav from '../../components/resume/ResumeNav';
import TemplatePicker from '../../components/resume/TemplatePicker';
import ATSScoreCircular from '../../components/resume/ATSScoreCircular';
import ExportActions from '../../components/resume/ExportActions';
import './Preview.css';
import './print.css';
import '../../components/resume/templates.css';

function Preview() {
  const { personalInfo, summary, education, experience, projects, skills, links, selectedTemplate, selectedColor } = useResumeStore();
  const [showToast, setShowToast] = useState(false);

  // Safety checks
  const safeColor = selectedColor || 'teal';
  const safeTemplate = selectedTemplate || 'classic';

  const hasContent = personalInfo.name || summary || education.length > 0 || 
                     experience.length > 0 || projects.length > 0 || 
                     skills.technical.length > 0 || skills.soft.length > 0 || skills.tools.length > 0 ||
                     links.github || links.linkedin;

  const handlePrint = () => {
    window.print();
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  return (
    <div className="preview-page">
      <ResumeNav />
      
      <div className="preview-content">
        <div className="preview-sidebar">
          <TemplatePicker />
          <ATSScoreCircular />
          <div className="export-section">
            <button className="export-btn primary" onClick={handlePrint}>
              📄 Download PDF
            </button>
            <ExportActions />
          </div>
        </div>
        
        <div className="preview-main">
          {showToast && (
            <div className="toast-notification">
              ✓ PDF export ready! Check your downloads.
            </div>
          )}
        
        {!hasContent ? (
          <div className="preview-empty-state">
            <p>Start building your resume to see the preview.</p>
          </div>
        ) : (
          <div className={`resume-document template-${safeTemplate} color-${safeColor}`}>
            {/* Header */}
            {(personalInfo.name || personalInfo.email || personalInfo.phone || personalInfo.location) && (
              <div className="resume-header">
                <h1 className="resume-name">{personalInfo.name || 'Your Name'}</h1>
                {(personalInfo.email || personalInfo.phone || personalInfo.location) && (
                  <div className="resume-contact">
                    {personalInfo.email && <span>{personalInfo.email}</span>}
                    {personalInfo.phone && <span>{personalInfo.phone}</span>}
                    {personalInfo.location && <span>{personalInfo.location}</span>}
                  </div>
                )}
                {(links.github || links.linkedin) && (
                  <div className="resume-links">
                    {links.github && <span>{links.github}</span>}
                    {links.linkedin && <span>{links.linkedin}</span>}
                  </div>
                )}
              </div>
            )}

            {/* Summary */}
            {summary && (
              <div className="resume-section">
                <h2 className="section-title">Summary</h2>
                <p className="section-text">{summary}</p>
              </div>
            )}

            {/* Experience */}
            {experience.length > 0 && (
              <div className="resume-section">
                <h2 className="section-title">Experience</h2>
                {experience.map((exp, index) => (
                  <div key={index} className="resume-entry">
                    <div className="entry-row">
                      <span className="entry-main">{exp.position}</span>
                      <span className="entry-date">{exp.startDate} - {exp.endDate}</span>
                    </div>
                    <div className="entry-sub">{exp.company}</div>
                    {exp.description && <p className="entry-desc">{exp.description}</p>}
                  </div>
                ))}
              </div>
            )}

            {/* Projects */}
            {projects.length > 0 && (
              <div className="resume-section">
                <h2 className="section-title">Projects</h2>
                {projects.map((proj, index) => (
                  <div key={index} className="resume-entry">
                    <div className="entry-main">{proj.name}</div>
                    <p className="entry-desc">{proj.description}</p>
                    {proj.techStack && proj.techStack.length > 0 && (
                      <div className="tech-stack-preview">
                        {proj.techStack.map((tech, idx) => (
                          <span key={idx} className="tech-badge">{tech}</span>
                        ))}
                      </div>
                    )}
                    {(proj.liveUrl || proj.githubUrl) && (
                      <div className="project-links">
                        {proj.liveUrl && <span className="link-icon">🔗 Live</span>}
                        {proj.githubUrl && <span className="link-icon">💻 GitHub</span>}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}

            {/* Education */}
            {education.length > 0 && (
              <div className="resume-section">
                <h2 className="section-title">Education</h2>
                {education.map((edu, index) => (
                  <div key={index} className="resume-entry">
                    <div className="entry-row">
                      <span className="entry-main">{edu.degree}</span>
                      <span className="entry-date">{edu.startDate} - {edu.endDate}</span>
                    </div>
                    <div className="entry-sub">{edu.school}</div>
                  </div>
                ))}
              </div>
            )}

            {/* Skills */}
            {(skills.technical.length > 0 || skills.soft.length > 0 || skills.tools.length > 0) && (
              <div className="resume-section">
                <h2 className="section-title">Skills</h2>
                {skills.technical.length > 0 && (
                  <div className="skill-group">
                    <div className="skill-group-label">Technical Skills</div>
                    <div className="skill-badges">
                      {skills.technical.map((skill, idx) => (
                        <span key={idx} className="skill-badge">{skill}</span>
                      ))}
                    </div>
                  </div>
                )}
                {skills.soft.length > 0 && (
                  <div className="skill-group">
                    <div className="skill-group-label">Soft Skills</div>
                    <div className="skill-badges">
                      {skills.soft.map((skill, idx) => (
                        <span key={idx} className="skill-badge">{skill}</span>
                      ))}
                    </div>
                  </div>
                )}
                {skills.tools.length > 0 && (
                  <div className="skill-group">
                    <div className="skill-group-label">Tools & Technologies</div>
                    <div className="skill-badges">
                      {skills.tools.map((skill, idx) => (
                        <span key={idx} className="skill-badge">{skill}</span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
        </div>
      </div>
    </div>
  );
}

export default Preview;
