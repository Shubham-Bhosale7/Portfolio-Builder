import React from 'react';
import { useState } from 'react';
import HeaderBar from './components/HeaderBar';
import PersonalInfo from './components/PersonalInfo';
import SkillsEditor from './components/SkillsEditor';
import ProjectsEditor from './components/ProjectsEditor';
import EducationEditor from './components/EducationEditor';
import Preview from './components/Preview';
import generateHTML from './utils/generateHtml';

function App() {
  const [view, setView] = useState('builder')
  const [portfolio, setPortfolio] = useState({
    name:'',
    title:'',
    bio:'',
    email:'',
    phone:'',
    linkedin:'',
    github:'',
    website:'',
    skills:[],
    projects:[],
    education:[],
    theme:'blue'
  })

  const [currentSkill, setCurrentSkill] = useState('')
  const [currentProject, setCurrentProject] = useState({ title: '', description: '', technologies: '', link: '' });
  const [currentEducation, setCurrentEducation] = useState({ degree: '', institution: '', year: '', description: '' });

  const addSkill = () => {
    if(currentSkill.trim()){
      setPortfolio({ ...portfolio, skills: [...portfolio.skills, currentSkill.trim()]})
      setCurrentSkill('')
    }
  }

  const removeSkill = (index) => {
    setPortfolio({ ...portfolio, skills: portfolio.skills.filter((_, i) => i !== index )})
  }

  const addProject = () => {
    if (currentProject.title.trim()){
      setPortfolio({ ...portfolio, projects: [...portfolio.projects, {...currentProject}]})
      setCurrentProject({ title: '', description: '', technologies: '', link: '' });
    }
  }

  const removeProject = (index) => {
    setPortfolio({ ...portfolio, projects: portfolio.projects.filter((_, i) => i !== index) });
  };
  
  const addEducation = () => {
    if (currentEducation.degree.trim()) {
      setPortfolio({ ...portfolio, education: [...portfolio.education, { ...currentEducation }] });
      setCurrentEducation({ degree: '', institution: '', year: '', description: '' });
    }
  };

  const removeEducation = (index) => {
    setPortfolio({ ...portfolio, education: portfolio.education.filter((_, i) => i !== index) });
  };

  const downloadPortfolio = () => {
    const html = generateHTML(portfolio);
    const blob = new Blob([html], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'portfolio.html';
    a.click();
    URL.revokeObjectURL(url);
  };

  if (view === 'preview') {
    return (
      <div className="min-h-screen bg-gray-50">
        <HeaderBar view={view} setView={setView} onDownload={downloadPortfolio} />
        <Preview html={generateHTML(portfolio)} />
      </div>
    );
  }

  return (
    <div className='min-h-screen bg-gray-50'>
      <HeaderBar view={view} setView={setView} onDownload={downloadPortfolio}/>

      <div className='max-w-4xl mx-auto p-8'>
        <PersonalInfo portfolio={portfolio} setPortfolio={setPortfolio}/>

        <SkillsEditor 
          portfolio={portfolio}
          currentSkill={currentSkill}
          setCurrentSkill={setCurrentSkill}
          addSkill={addSkill}
          removeSkill={removeSkill}
        />

        <ProjectsEditor 
          portfolio={portfolio}
          currentProject={currentProject}
          setCurrentProject={setCurrentProject}
          addProject={addProject}
          removeProject={removeProject}
        />

        <EducationEditor
          portfolio={portfolio}
          currentEducation={currentEducation}
          setCurrentEducation={setCurrentEducation}
          addEducation={addEducation}
          removeEducation={removeEducation}
        />
      </div>
    </div>
  );
}

export default App;