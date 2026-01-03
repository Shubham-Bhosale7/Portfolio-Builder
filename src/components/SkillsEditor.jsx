import React from 'react'
import { Plus, Trash2 } from 'lucide-react'

function SkillsEditor({ portfolio, currentSkill, setCurrentSkill, addSkill, removeSkill}) {
  return (
    <div className="bg-white rounded-lg shadow-md p-8 mb-6">
      <h2 className='text-xl font-bold mb-6'>Skills</h2>
      <div className='flex gap-2 mb-4'>
        <input 
          type='text'
          placeholder='Add a skill'
          value={currentSkill}
          onChange={(e) => setCurrentSkill(e.target.value)}  
          onKeyPress={(e) => e.key === 'Enter' && addSkill()}
          className='flex-1 p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none'
        />
        <button 
          onClick={addSkill} 
          className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-2"
        >
          <Plus size={18}/>
          Add
        </button>
      </div>
      <div className='flex flex-wrap gap-2'>
        {portfolio.skills.map((skill, index) => (
          <span key={index} className='bg-blue-100 text-blue-800 px-4 py-2 rounded-full flex items-center gap-2'>
            {skill}
            <button onClick={() => removeSkill(index)} className='bover:text-red-600'>
              <Trash2 size={14}/>
            </button>
          </span>
        ))}
      </div>
    </div>
  )
}

export default SkillsEditor