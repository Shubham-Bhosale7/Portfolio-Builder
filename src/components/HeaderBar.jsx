import React from 'react'
import { Eye, Download, Save} from 'lucide-react'

function HeaderBar({view, setView, onDownload}) {
  

  return (
    <div className="bg-white shadow-sm border-b sticky top-0 z-10">
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        <h1 className='text-2xl font-bold text-gray-800'>{view === 'preview' ? 'Portfolio Preview' : 'Portfolio Builder'}</h1>
        <div className='flex gap-3'>
          {view === 'builder' ? (
            <>
              <button
                onClick={() => setView('preview')}
                className='px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-2'
                >
                <Eye size={18}/>
                Preview
              </button>
              <button
                onClick={onDownload}
                className='px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 flex items-center gap-2'
                >
                <Download size={18}/>
                Download
              </button>
              
            </>
          ) : (
            <>
              <button
                onClick={() => setView('builder')}
                className='px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 flex items-center gap-2'
                >
                <Save size={18}/>
                Back To Editor
              </button>
              <button
                onClick={onDownload}
                className='px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 flex items-center gap-2'
                >
                <Download size={18}/>
                Download
              </button>
            </>
          )}

        </div>
      </div>
    </div>
  )
}

export default HeaderBar