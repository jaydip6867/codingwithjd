import React from 'react'
import './CodeViewer.css'

function CodeViewer({file,code}) {
  return (
    <div className="codeContainer">
      <div className="fileName">
        📄 {file}
      </div>
      <pre>
        <code>
          {code}
        </code>
      </pre>
    </div>
  )
}

export default CodeViewer
