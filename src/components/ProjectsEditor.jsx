import React from 'react'
import { Plus, Trash2 } from 'lucide-react';

function ProjectsEditor({portfolio, currentProject, setCurrentProject, addProject, removeProject}) {
  return (
    <div className="bg-white rounded-lg shadow-md p-8 mb-6">
      <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
        <span className="inline-flex items-center"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide"><path d="M20 14v7a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-7"/><path d="M7 10V5a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1v5"/><path d="M16 3v4"/></svg></span>
        Projects
      </h2>
      <div className='space-y-4 mb-6'>
        <input
          type="text"
          placeholder="Project Title"
          value={currentProject.title}
          onChange={(e) => setCurrentProject({ ...currentProject, title: e.target.value })}
          className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
        />
        <textarea
          placeholder="Project Description"
          value={currentProject.description}
          onChange={(e) => setCurrentProject({ ...currentProject, description: e.target.value })}
          className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          rows="3"
        />
        <input
          type="text"
          placeholder="Technologies (comma-separated)"
          value={currentProject.technologies}
          onChange={(e) => setCurrentProject({ ...currentProject, technologies: e.target.value })}
          className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
        />
        <input
          type="url"
          placeholder="Project Link (optional)"
          value={currentProject.link}
          onChange={(e) => setCurrentProject({ ...currentProject, link: e.target.value })}
          className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
        />
        <button
          onClick={addProject}
          className='w-full px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center justify-center gap-2'
        >
          <Plus size={18} />
          Add Project
        </button>
      </div>
      <div className="space-y-4">
        {portfolio.projects.map((project, index) => (
          <div key={index} className="border rounded-lg p-4 bg-gray-50">
            <div className="flex justify-between items-start mb-2">
              <h3 className="font-bold text-lg">{project.title}</h3>
              <button
                onClick={() => removeProject(index)}
                className="text-red-600 hover:text-red-800"
              >
                <Trash2 size={18} />
              </button>
            </div>
            <p className="text-gray-600 mb-2">{project.description}</p>
            {project.technologies && (
              <p className="text-sm text-gray-500">Tech: {project.technologies}</p>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

export default ProjectsEditor