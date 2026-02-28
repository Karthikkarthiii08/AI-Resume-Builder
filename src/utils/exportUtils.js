// Export utilities for resume

export function generatePlainText(resumeData) {
  const { personalInfo, summary, education, experience, projects, skills, links } = resumeData;
  
  let text = '';
  
  // Name
  if (personalInfo.name) {
    text += `${personalInfo.name}\n`;
    text += '='.repeat(personalInfo.name.length) + '\n\n';
  }
  
  // Contact
  const contactParts = [];
  if (personalInfo.email) contactParts.push(personalInfo.email);
  if (personalInfo.phone) contactParts.push(personalInfo.phone);
  if (personalInfo.location) contactParts.push(personalInfo.location);
  
  if (contactParts.length > 0) {
    text += contactParts.join(' | ') + '\n\n';
  }
  
  // Links
  if (links.github || links.linkedin) {
    if (links.github) text += `GitHub: ${links.github}\n`;
    if (links.linkedin) text += `LinkedIn: ${links.linkedin}\n`;
    text += '\n';
  }
  
  // Summary
  if (summary) {
    text += 'SUMMARY\n';
    text += '-------\n';
    text += summary + '\n\n';
  }
  
  // Experience
  if (experience.length > 0) {
    text += 'EXPERIENCE\n';
    text += '----------\n';
    experience.forEach(exp => {
      text += `${exp.position} at ${exp.company}\n`;
      text += `${exp.startDate} - ${exp.endDate}\n`;
      if (exp.description) {
        text += exp.description + '\n';
      }
      text += '\n';
    });
  }
  
  // Projects
  if (projects.length > 0) {
    text += 'PROJECTS\n';
    text += '--------\n';
    projects.forEach(proj => {
      text += `${proj.name}\n`;
      text += proj.description + '\n';
      if (proj.techStack && proj.techStack.length > 0) {
        text += `Tech: ${proj.techStack.join(', ')}\n`;
      }
      if (proj.liveUrl) {
        text += `Live: ${proj.liveUrl}\n`;
      }
      if (proj.githubUrl) {
        text += `GitHub: ${proj.githubUrl}\n`;
      }
      text += '\n';
    });
  }
  
  // Education
  if (education.length > 0) {
    text += 'EDUCATION\n';
    text += '---------\n';
    education.forEach(edu => {
      text += `${edu.degree}\n`;
      text += `${edu.school}\n`;
      text += `${edu.startDate} - ${edu.endDate}\n\n`;
    });
  }
  
  // Skills
  if (skills.technical.length > 0 || skills.soft.length > 0 || skills.tools.length > 0) {
    text += 'SKILLS\n';
    text += '------\n';
    if (skills.technical.length > 0) {
      text += `Technical: ${skills.technical.join(', ')}\n`;
    }
    if (skills.soft.length > 0) {
      text += `Soft Skills: ${skills.soft.join(', ')}\n`;
    }
    if (skills.tools.length > 0) {
      text += `Tools: ${skills.tools.join(', ')}\n`;
    }
  }
  
  return text.trim();
}

export function copyToClipboard(text) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    return navigator.clipboard.writeText(text);
  } else {
    // Fallback for older browsers
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    try {
      document.execCommand('copy');
      document.body.removeChild(textarea);
      return Promise.resolve();
    } catch (err) {
      document.body.removeChild(textarea);
      return Promise.reject(err);
    }
  }
}

export function validateResumeForExport(resumeData) {
  const warnings = [];
  
  // Check for name
  if (!resumeData.personalInfo.name || resumeData.personalInfo.name.trim() === '') {
    warnings.push('Missing name');
  }
  
  // Check for at least one project or experience
  const hasProjects = resumeData.projects.length > 0;
  const hasExperience = resumeData.experience.length > 0;
  
  if (!hasProjects && !hasExperience) {
    warnings.push('No projects or experience added');
  }
  
  return {
    isValid: warnings.length === 0,
    warnings
  };
}

export function triggerPrint() {
  window.print();
}
