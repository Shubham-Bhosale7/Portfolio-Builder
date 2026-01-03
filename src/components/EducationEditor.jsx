import React from 'react';
import { Plus, Trash2 } from 'lucide-react';

export default function EducationEditor({ portfolio, currentEducation, setCurrentEducation, addEducation, removeEducation }) {
  return (
    <div className="bg-white rounded-lg shadow-md p-8">
      <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
        <span className="inline-flex items-center"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg></span>
        Education
      </h2>
      <div className="space-y-4 mb-6">
        <input
          type="text"
          placeholder="Degree"
          value={currentEducation.degree}
          onChange={(e) => setCurrentEducation({ ...currentEducation, degree: e.target.value })}
          className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
        />
        <input
          type="text"
          placeholder="Institution"
          value={currentEducation.institution}
          onChange={(e) => setCurrentEducation({ ...currentEducation, institution: e.target.value })}
          className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
        />
        <input
          type="text"
          placeholder="Year (e.g., 2020-2024)"
          value={currentEducation.year}
          onChange={(e) => setCurrentEducation({ ...currentEducation, year: e.target.value })}
          className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
        />
        <textarea
          placeholder="Additional details (optional)"
          value={currentEducation.description}
          onChange={(e) => setCurrentEducation({ ...currentEducation, description: e.target.value })}
          className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          rows="2"
        />
        <button
          onClick={addEducation}
          className="w-full px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center justify-center gap-2"
        >
          <Plus size={18} />
          Add Education
        </button>
      </div>
      <div className="space-y-4">
        {portfolio.education.map((edu, index) => (
          <div key={index} className="border rounded-lg p-4 bg-gray-50">
            <div className="flex justify-between items-start mb-2">
              <div>
                <h3 className="font-bold text-lg">{edu.degree}</h3>
                <p className="text-gray-600">{edu.institution}</p>
                <p className="text-sm text-gray-500">{edu.year}</p>
              </div>
              <button
                onClick={() => removeEducation(index)}
                className="text-red-600 hover:text-red-800"
              >
                <Trash2 size={18} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
