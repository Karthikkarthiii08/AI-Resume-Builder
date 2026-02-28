import React from 'react';
import { useResumeStore } from '../../store/resumeStore';
import './ResumePreviewPanel.css';
import './templates.css';

function ResumePreviewPanel() {
  const { personalInfo, summary, education, experience, projects, skills, links, selectedTemplate, selectedColor } = useResumeStore();

  // Safety check for selectedColor
  const safeColor = selectedColor || 'teal';
  const safeTemplate = selectedTemplate || 'classic';

  const hasContent = personalInfo.name || summary || education.length > 0 || 
                     experience.length > 0 || projects.length > 0 || 
                     skills.technical.length > 0 || skills.soft.length > 0 || skills.tools.length > 0 ||
                     links.github || links.linkedin;

  if (!hasContent) {
    return (
      <div className="preview-panel">
        <div className="preview-container">
          <div className="preview-empty">
            <p>Your resume preview will appear here as you fill in the form.</p>
          </div>
        </div>
      </div>
    );
  }

  // Modern template uses two-column layout
  if (safeTemplate === 'modern') {
    return (
      <div className="preview-panel">
        <div className="preview-container">
          <div className={`resume-preview template-${safeTemplate} color-${safeColor}`}>
            {/* Header */}
            <div className="resume-header">
              <h1 className="resume-name">{personalInfo.name || 'Your Name'}</h1>
              {(personalInfo.email || personalInfo.phone || personalInfo.location) && (
                <div className="resume-contact">
                  {personalInfo.email && <span>{personalInfo.email}</span>}
                  {personalInfo.phone && <span>{personalInfo.phone}</span>}
                  {personalInfo.location && <span>{personalInfo.location}</span>}
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="resume-sidebar">
              {/* Links */}
              {(links.github || links.linkedin) && (
                <div className="resume-section sidebar-section">
                  <h2 className="section-title">Contact</h2>
                  <div className="resume-links">
                    {links.github && <div style={{ marginBottom: '0.5rem', wordBreak: 'break-all' }}>{links.github}</div>}
                    {links.linkedin && <div style={{ wordBreak: 'break-all' }}>{links.linkedin}</div>}
                  </div>
                </div>
              )}

              {/* Skills */}
              {(skills.technical.length > 0 || skills.soft.length > 0 || skills.tools.length > 0) && (
                <div className="resume-section sidebar-section">
                  <h2 className="section-title">Skills</h2>
                  {skills.technical.length > 0 && (
                    <div className="skill-group" style={{ marginBottom: '1rem' }}>
                      <div className="skill-group-label" style={{ fontSize: '0.75rem', fontWeight: '600', marginBottom: '0.5rem' }}>Technical</div>
                      <div className="skill-badges">
                        {skills.technical.map((skill, idx) => (
                          <span key={idx} className="skill-badge">{skill}</span>
                        ))}
                      </div>
                    </div>
                  )}
                  {skills.soft.length > 0 && (
                    <div className="skill-group" style={{ marginBottom: '1rem' }}>
                      <div className="skill-group-label" style={{ fontSize: '0.75rem', fontWeight: '600', marginBottom: '0.5rem' }}>Soft Skills</div>
                      <div className="skill-badges">
                        {skills.soft.map((skill, idx) => (
                          <span key={idx} className="skill-badge">{skill}</span>
                        ))}
                      </div>
                    </div>
                  )}
                  {skills.tools.length > 0 && (
                    <div className="skill-group">
                      <div className="skill-group-label" style={{ fontSize: '0.75rem', fontWeight: '600', marginBottom: '0.5rem' }}>Tools</div>
                      <div className="skill-badges">
                        {skills.tools.map((skill, idx) => (
                          <span key={idx} className="skill-badge">{skill}</span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Education */}
              {education.length > 0 && (
                <div className="resume-section sidebar-section">
                  <h2 className="section-title">Education</h2>
                  {education.map((edu, index) => (
                    <div key={index} className="resume-entry" style={{ marginBottom: '1rem' }}>
                      <div className="entry-main" style={{ fontSize: '0.875rem', fontWeight: '600' }}>{edu.degree}</div>
                      <div className="entry-sub" style={{ fontSize: '0.75rem' }}>{edu.school}</div>
                      <div className="entry-date" style={{ fontSize: '0.75rem', color: '#666666' }}>{edu.startDate} - {edu.endDate}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Main Content */}
            <div className="resume-main">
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
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Classic and Minimal templates use single-column layout

  return (
    <div className="preview-panel">
      <div className="preview-container">
        <div className={`resume-preview template-${safeTemplate} color-${safeColor}`}>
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
      </div>
    </div>
  );
}

export default ResumePreviewPanel;
