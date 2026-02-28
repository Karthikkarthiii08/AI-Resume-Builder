import React, { useEffect } from 'react';
import { useResumeStore } from '../../store/resumeStore';
import ResumeNav from '../../components/resume/ResumeNav';
import TemplatePicker from '../../components/resume/TemplatePicker';
import ATSScore from '../../components/resume/ATSScore';
import ImprovementPanel from '../../components/resume/ImprovementPanel';
import PersonalInfoForm from '../../components/resume/PersonalInfoForm';
import SummaryForm from '../../components/resume/SummaryForm';
import EducationForm from '../../components/resume/EducationForm';
import ExperienceForm from '../../components/resume/ExperienceForm';
import ProjectsFormNew from '../../components/resume/ProjectsFormNew';
import SkillsFormNew from '../../components/resume/SkillsFormNew';
import LinksForm from '../../components/resume/LinksForm';
import ResumePreviewPanel from '../../components/resume/ResumePreviewPanel';
import './Builder.css';

function Builder() {
  const store = useResumeStore();
  
  // Safety check: if store is corrupted, clear and reload
  useEffect(() => {
    try {
      const { skills, selectedColor, selectedTemplate } = store;
      
      // Check if critical fields are missing or invalid
      if (!skills || typeof skills !== 'object' || 
          !selectedColor || !selectedTemplate) {
        console.warn('Corrupted store detected. Clearing localStorage...');
        localStorage.removeItem('resumeBuilderData');
        window.location.reload();
      }
    } catch (error) {
      console.error('Store validation error:', error);
      localStorage.removeItem('resumeBuilderData');
      window.location.reload();
    }
  }, []);

  return (
    <div className="builder-page">
      <ResumeNav />
      
      <div className="builder-container">
        <div className="builder-left">
          <div className="builder-header">
            <h1>Build Your Resume</h1>
            <button className="load-sample-btn" onClick={store.loadSampleData}>
              Load Sample Data
            </button>
          </div>
          
          <TemplatePicker />
          <ATSScore />
          <ImprovementPanel />
          
          <div className="builder-forms">
            <PersonalInfoForm />
            <SummaryForm />
            <EducationForm />
            <ExperienceForm />
            <ProjectsFormNew />
            <SkillsFormNew />
            <LinksForm />
          </div>
        </div>
        
        <div className="builder-right">
          <ResumePreviewPanel />
        </div>
      </div>
    </div>
  );
}

export default Builder;
