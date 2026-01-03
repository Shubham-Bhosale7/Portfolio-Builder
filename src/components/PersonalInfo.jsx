import React from 'react'
import { User } from 'lucide-react'
import themes from '../themes'

function PersonalInfo({ portfolio, setPortfolio}) {
  return (
    <div className='bg-white rounded-lg shadow-md p-8 mb-6'>
      <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
        <User size={24} />
        Personal Information
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <input 
          type='text'
          placeholder='Full Name'
          value={portfolio.name}
          onChange={(e) => setPortfolio({ ...portfolio, name: e.target.value })}
          className='p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none'
        />
        <input 
          type='text'
          placeholder='Professional Title'
          value={portfolio.title}
          onChange={(e) => setPortfolio({ ...portfolio, title: e.target.value })}
          className='p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none'
        />
      </div>
      <textarea 
        placeholder='Brief bio about yourself...'
        value={portfolio.bio}
        onChange={(e) => setPortfolio({ ...portfolio, bio:e.target.value})}
        className='w-full p-3 border rounded-lg mt-4 focus:ring-2 focus:ring-blue-500 outline-none'
        rows='3'
      />

      <h3 className='font-semibold mt-6 mb-3'>Contact Information</h3>
      <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
        <input 
          type='email'
          placeholder='Email'
          value={portfolio.email}
          onChange={(e) => setPortfolio({ ...portfolio, email:e.target.value})}
          className='p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none'
        />
        <input
          type="tel"
          placeholder="Phone"
          value={portfolio.phone}
          onChange={(e) => setPortfolio({ ...portfolio, phone: e.target.value })}
          className="p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
        />
        <input
          type="url"
          placeholder="LinkedIn URL"
          value={portfolio.linkedin}
          onChange={(e) => setPortfolio({ ...portfolio, linkedin: e.target.value })}
          className="p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
        />
        <input
          type="url"
          placeholder="GitHub URL"
          value={portfolio.github}
          onChange={(e) => setPortfolio({ ...portfolio, github: e.target.value })}
          className="p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
        />
        <input
          type="url"
          placeholder="Personal Website"
          value={portfolio.website}
          onChange={(e) => setPortfolio({ ...portfolio, website: e.target.value })}
          className="p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none md:col-span-2"
        />
      </div>

      <h3 className='font-semibold mt-6 mb-3'>Theme Color</h3>
      <div className='flex gap-3'>
        {Object.keys(themes).map(theme => (
          <button 
            key={theme}
            onClick={() => setPortfolio({ ...portfolio, theme })}
            className={`w-12 h-12 rounded-lg border-4 ${portfolio.theme === theme ? 'border-gray-800': 'border-gray-300'}`}
            style={{background: themes[theme].primary}}
          />
        )) }
      </div>
    </div>
  )
}

export default PersonalInfo