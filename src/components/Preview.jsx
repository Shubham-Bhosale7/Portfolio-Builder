import React from 'react';

export default function Preview({ html }) {
  return (
    <div className="p-8">
      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        <iframe
          srcDoc={html}
          className="w-full border-0"
          style={{ height: 'calc(100vh - 200px)' }}
          title="Portfolio Preview"
        />
      </div>
    </div>
  );
}
