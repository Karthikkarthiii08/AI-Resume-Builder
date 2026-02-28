import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const defaultState = {
  version: 2,
  personalInfo: {
    name: '',
    email: '',
    phone: '',
    location: ''
  },
  summary: '',
  education: [],
  experience: [],
  projects: [],
  skills: {
    technical: [],
    soft: [],
    tools: []
  },
  links: {
    github: '',
    linkedin: ''
  },
  selectedTemplate: 'classic',
  selectedColor: 'teal'
};

export const useResumeStore = create(
  persist(
    (set, get) => ({
      ...defaultState,
      
      updatePersonalInfo: (info) => set({ personalInfo: info }),
      updateSummary: (summary) => set({ summary }),
      updateSkills: (skills) => set({ skills }),
      updateLinks: (links) => set({ links }),
      setTemplate: (template) => set({ selectedTemplate: template }),
      setColor: (color) => set({ selectedColor: color }),
      
      // Skills management
      addSkill: (category, skill) => set((state) => ({
        skills: {
          ...state.skills,
          [category]: [...state.skills[category], skill]
        }
      })),
      removeSkill: (category, index) => set((state) => ({
        skills: {
          ...state.skills,
          [category]: state.skills[category].filter((_, i) => i !== index)
        }
      })),
      suggestSkills: () => set((state) => ({
        skills: {
          technical: [...new Set([...state.skills.technical, 'TypeScript', 'React', 'Node.js', 'PostgreSQL', 'GraphQL'])],
          soft: [...new Set([...state.skills.soft, 'Team Leadership', 'Problem Solving'])],
          tools: [...new Set([...state.skills.tools, 'Git', 'Docker', 'AWS'])]
        }
      })),
      
      addEducation: (edu) => set((state) => ({ 
        education: [...state.education, edu] 
      })),
      updateEducation: (index, edu) => set((state) => ({
        education: state.education.map((e, i) => i === index ? edu : e)
      })),
      removeEducation: (index) => set((state) => ({
        education: state.education.filter((_, i) => i !== index)
      })),
      
      addExperience: (exp) => set((state) => ({ 
        experience: [...state.experience, exp] 
      })),
      updateExperience: (index, exp) => set((state) => ({
        experience: state.experience.map((e, i) => i === index ? exp : e)
      })),
      removeExperience: (index) => set((state) => ({
        experience: state.experience.filter((_, i) => i !== index)
      })),
      
      addProject: (proj) => set((state) => ({ 
        projects: [...state.projects, { ...proj, id: Date.now() }] 
      })),
      updateProject: (id, proj) => set((state) => ({
        projects: state.projects.map((p) => p.id === id ? { ...p, ...proj } : p)
      })),
      removeProject: (id) => set((state) => ({
        projects: state.projects.filter((p) => p.id !== id)
      })),
      
      loadSampleData: () => set({
        personalInfo: {
          name: 'Alex Johnson',
          email: 'alex.johnson@email.com',
          phone: '(555) 123-4567',
          location: 'San Francisco, CA'
        },
        summary: 'Full-stack developer with 5+ years of experience building scalable web applications. Passionate about clean code and user experience.',
        education: [
          {
            school: 'University of California, Berkeley',
            degree: 'Bachelor of Science in Computer Science',
            startDate: '2015',
            endDate: '2019'
          }
        ],
        experience: [
          {
            company: 'Tech Corp',
            position: 'Senior Software Engineer',
            startDate: '2021',
            endDate: 'Present',
            description: 'Led development of microservices architecture serving 1M+ users. Reduced API response time by 40%.'
          },
          {
            company: 'StartupXYZ',
            position: 'Software Engineer',
            startDate: '2019',
            endDate: '2021',
            description: 'Built and maintained React-based dashboard. Implemented CI/CD pipeline reducing deployment time by 60%.'
          }
        ],
        projects: [
          {
            id: Date.now(),
            name: 'E-commerce Platform',
            description: 'Built full-stack e-commerce platform with React, Node.js, and PostgreSQL. Integrated Stripe payments.',
            techStack: ['React', 'Node.js', 'PostgreSQL', 'Stripe'],
            liveUrl: 'https://demo.example.com',
            githubUrl: 'https://github.com/alexj/ecommerce'
          }
        ],
        skills: {
          technical: ['JavaScript', 'TypeScript', 'React', 'Node.js', 'Python', 'PostgreSQL'],
          soft: ['Team Leadership', 'Problem Solving', 'Communication'],
          tools: ['Git', 'Docker', 'AWS', 'VS Code']
        },
        links: {
          github: 'https://github.com/alexjohnson',
          linkedin: 'https://linkedin.com/in/alexjohnson'
        }
      }),
      
      // Get top 3 improvements
      getTopImprovements: () => {
        const state = get();
        const improvements = [];
        
        // Check projects
        if (state.projects.length < 2) {
          improvements.push({
            priority: 1,
            text: 'Add at least 2 projects to showcase your work.',
            action: 'Add more projects with descriptions and links.'
          });
        }
        
        // Check for numbers in bullets
        const hasNumbers = [...state.experience, ...state.projects].some(item => {
          const text = (item.description || '') + (item.name || '');
          return /\d+[%kKmM]?|\d+\+|\d+x/i.test(text);
        });
        if (!hasNumbers) {
          improvements.push({
            priority: 2,
            text: 'Add measurable impact with numbers (%, X, k).',
            action: 'Include metrics like "increased by 40%" or "reduced by 2x".'
          });
        }
        
        // Check summary length
        const summaryWords = state.summary.trim().split(/\s+/).filter(w => w.length > 0).length;
        if (summaryWords < 40) {
          improvements.push({
            priority: 3,
            text: 'Expand your professional summary to 40-120 words.',
            action: 'Add more details about your experience and strengths.'
          });
        }
        
        // Check skills count
        const totalSkills = state.skills.technical.length + state.skills.soft.length + state.skills.tools.length;
        if (totalSkills < 8) {
          improvements.push({
            priority: 4,
            text: 'Add more skills to reach at least 8 items.',
            action: 'Include technical skills, tools, and frameworks you know.'
          });
        }
        
        // Check experience
        if (state.experience.length === 0) {
          improvements.push({
            priority: 5,
            text: 'Add work experience or internship details.',
            action: 'Include relevant project work if you lack formal experience.'
          });
        }
        
        return improvements.slice(0, 3);
      },
      
      // ATS Score calculation (deterministic, no AI)
      calculateATSScore: () => {
        const state = get();
        let score = 0;
        const suggestions = [];
        
        // Name provided (+10)
        if (state.personalInfo.name && state.personalInfo.name.trim().length > 0) {
          score += 10;
        } else {
          suggestions.push({ text: 'Add your name', points: 10 });
        }
        
        // Email provided (+10)
        if (state.personalInfo.email && state.personalInfo.email.trim().length > 0) {
          score += 10;
        } else {
          suggestions.push({ text: 'Add your email address', points: 10 });
        }
        
        // Phone provided (+5)
        if (state.personalInfo.phone && state.personalInfo.phone.trim().length > 0) {
          score += 5;
        } else {
          suggestions.push({ text: 'Add your phone number', points: 5 });
        }
        
        // Summary > 50 chars (+10)
        if (state.summary && state.summary.trim().length > 50) {
          score += 10;
        } else {
          suggestions.push({ text: 'Add a professional summary (50+ characters)', points: 10 });
        }
        
        // Summary contains action verbs (+10)
        const actionVerbs = ['built', 'led', 'designed', 'improved', 'developed', 'created', 'managed', 'implemented', 'optimized', 'achieved'];
        const summaryLower = state.summary.toLowerCase();
        const hasActionVerbs = actionVerbs.some(verb => summaryLower.includes(verb));
        if (hasActionVerbs && state.summary.trim().length > 50) {
          score += 10;
        } else if (state.summary.trim().length > 50) {
          suggestions.push({ text: 'Use action verbs in summary (built, led, designed, etc.)', points: 10 });
        }
        
        // At least 1 experience entry with bullets (+15)
        if (state.experience.length >= 1 && state.experience.some(exp => exp.description && exp.description.trim().length > 0)) {
          score += 15;
        } else {
          suggestions.push({ text: 'Add at least 1 work experience with description', points: 15 });
        }
        
        // At least 1 education entry (+10)
        if (state.education.length >= 1) {
          score += 10;
        } else {
          suggestions.push({ text: 'Add your education details', points: 10 });
        }
        
        // At least 5 skills (+10)
        const totalSkills = state.skills.technical.length + state.skills.soft.length + state.skills.tools.length;
        if (totalSkills >= 5) {
          score += 10;
        } else {
          suggestions.push({ text: `Add at least 5 skills (currently ${totalSkills})`, points: 10 });
        }
        
        // At least 1 project (+10)
        if (state.projects.length >= 1) {
          score += 10;
        } else {
          suggestions.push({ text: 'Add at least 1 project', points: 10 });
        }
        
        // LinkedIn provided (+5)
        if (state.links.linkedin && state.links.linkedin.trim().length > 0) {
          score += 5;
        } else {
          suggestions.push({ text: 'Add your LinkedIn profile', points: 5 });
        }
        
        // GitHub provided (+5)
        if (state.links.github && state.links.github.trim().length > 0) {
          score += 5;
        } else {
          suggestions.push({ text: 'Add your GitHub profile', points: 5 });
        }
        
        // Sort suggestions by points (highest first) and take top 5
        const sortedSuggestions = suggestions.sort((a, b) => b.points - a.points).slice(0, 5);
        
        return {
          score: Math.min(score, 100),
          suggestions: sortedSuggestions
        };
      }
    }),
    {
      name: 'resumeBuilderData',
      version: 2,
      migrate: (persistedState, version) => {
        // If state is corrupted or invalid, return default state
        if (!persistedState || typeof persistedState !== 'object') {
          console.warn('Invalid localStorage data detected. Resetting to defaults.');
          return defaultState;
        }

        try {
          // Migrate old skills format to new format
          if (version < 2 && persistedState.skills && typeof persistedState.skills === 'string') {
            const skillsArray = persistedState.skills.split(',').map(s => s.trim()).filter(s => s.length > 0);
            persistedState.skills = {
              technical: skillsArray,
              soft: [],
              tools: []
            };
          }
          
          // Ensure skills object exists and is valid
          if (!persistedState.skills || typeof persistedState.skills !== 'object') {
            persistedState.skills = {
              technical: [],
              soft: [],
              tools: []
            };
          }
          
          // Ensure each skill category exists
          if (!Array.isArray(persistedState.skills.technical)) {
            persistedState.skills.technical = [];
          }
          if (!Array.isArray(persistedState.skills.soft)) {
            persistedState.skills.soft = [];
          }
          if (!Array.isArray(persistedState.skills.tools)) {
            persistedState.skills.tools = [];
          }
          
          // Ensure projects have IDs and required fields
          if (persistedState.projects && Array.isArray(persistedState.projects)) {
            persistedState.projects = persistedState.projects.map((proj, idx) => ({
              ...proj,
              id: proj.id || Date.now() + idx,
              techStack: Array.isArray(proj.techStack) ? proj.techStack : [],
              liveUrl: proj.liveUrl || proj.link || '',
              githubUrl: proj.githubUrl || ''
            }));
          } else {
            persistedState.projects = [];
          }
          
          // Ensure selectedColor exists (new feature)
          if (!persistedState.selectedColor) {
            persistedState.selectedColor = 'teal';
          }
          
          // Ensure selectedTemplate exists
          if (!persistedState.selectedTemplate) {
            persistedState.selectedTemplate = 'classic';
          }
          
          // Ensure personalInfo exists
          if (!persistedState.personalInfo || typeof persistedState.personalInfo !== 'object') {
            persistedState.personalInfo = defaultState.personalInfo;
          }
          
          // Ensure links exists
          if (!persistedState.links || typeof persistedState.links !== 'object') {
            persistedState.links = defaultState.links;
          }
          
          // Ensure arrays exist
          if (!Array.isArray(persistedState.education)) {
            persistedState.education = [];
          }
          if (!Array.isArray(persistedState.experience)) {
            persistedState.experience = [];
          }
          
          // Ensure summary exists
          if (typeof persistedState.summary !== 'string') {
            persistedState.summary = '';
          }
          
          return persistedState;
        } catch (error) {
          console.error('Migration error:', error);
          console.warn('Resetting to default state due to migration error.');
          return defaultState;
        }
      }
    }
  )
);
