import { useState } from 'react'
import Upload from './components/Upload'
import Chat from './components/Chat'

export default function App() {
  const [uploadedFile, setUploadedFile] = useState<string | null>(null)

  return (
    <div style={{
      minHeight: '100vh',
      background: '#f8f8f6',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      padding: '2rem 1rem',
    }}>
      {/* Header */}
      <div style={{ width: '100%', maxWidth: 720, marginBottom: '2rem' }}>
        <h1 style={{ fontSize: 24, fontWeight: 500, color: '#1a1a1a', marginBottom: 4 }}>
          Doc Q&amp;A
        </h1>
        <p style={{ fontSize: 14, color: '#888' }}>
          Upload a PDF and ask questions — answers include page references
        </p>
      </div>

      {/* Main card */}
      <div style={{
        width: '100%',
        maxWidth: 720,
        background: '#fff',
        borderRadius: 16,
        border: '0.5px solid #d3d1c7',
        padding: '1.5rem',
        display: 'flex',
        flexDirection: 'column',
        minHeight: uploadedFile ? 560 : 'auto',
      }}>
        {!uploadedFile ? (
          <>
            <Upload onUploaded={(name) => setUploadedFile(name)} />
            <p style={{ fontSize: 12, color: '#aaa', textAlign: 'center', marginTop: 16 }}>
              Your document is processed locally and never stored permanently
            </p>
          </>
        ) : (
          <>
            {/* File badge + reset */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: 16,
              paddingBottom: 12,
              borderBottom: '0.5px solid #d3d1c7',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ fontSize: 16 }}>📄</span>
                <span style={{ fontSize: 13, fontWeight: 500, color: '#185FA5' }}>
                  {uploadedFile}
                </span>
              </div>
              <button
                onClick={() => setUploadedFile(null)}
                style={{
                  fontSize: 12,
                  color: '#888',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  padding: '4px 8px',
                  borderRadius: 6,
                }}
              >
                Upload new PDF
              </button>
            </div>

            <div style={{ flex: 1 }}>
              <Chat filename={uploadedFile} />
            </div>
          </>
        )}
      </div>

      <p style={{ fontSize: 12, color: '#bbb', marginTop: 24 }}>
        Powered by OpenAI + LangChain + ChromaDB
      </p>
    </div>
  )
}
