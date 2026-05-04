import React, { useState, useRef } from 'react'
import axios from 'axios'
import { API_BASE } from '../config'

interface UploadProps {
  onUploaded: (filename: string) => void
}

export default function Upload({ onUploaded }: UploadProps) {
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState('')
  const [dragging, setDragging] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  const handleFile = async (file: File) => {
    if (!file.name.endsWith('.pdf')) {
      setError('Only PDF files are supported.')
      return
    }
    setError('')
    setUploading(true)
    try {
      const form = new FormData()
      form.append('file', file)
      await axios.post(`${API_BASE}/upload`, form)
      onUploaded(file.name)
    } catch (e: any) {
      setError(e?.response?.data?.detail || 'Upload failed. Is the backend running?')
    } finally {
      setUploading(false)
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setDragging(false)
    const file = e.dataTransfer.files[0]
    if (file) handleFile(file)
  }

  return (
    <div>
      <div
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => { e.preventDefault(); setDragging(true) }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        style={{
          border: `2px dashed ${dragging ? '#185FA5' : '#d3d1c7'}`,
          borderRadius: 12,
          padding: '2.5rem 1.5rem',
          textAlign: 'center',
          cursor: 'pointer',
          background: dragging ? '#E6F1FB' : '#fff',
          transition: 'all 0.15s',
        }}
      >
        <div style={{ fontSize: 32, marginBottom: 12 }}>📄</div>
        <p style={{ fontSize: 15, fontWeight: 500, color: '#1a1a1a', marginBottom: 6 }}>
          {uploading ? 'Uploading & processing...' : 'Drop your PDF here'}
        </p>
        <p style={{ fontSize: 13, color: '#888' }}>
          {uploading ? 'This may take a few seconds' : 'or click to browse — max 20MB'}
        </p>
        <input
          ref={inputRef}
          type="file"
          accept=".pdf"
          style={{ display: 'none' }}
          onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
        />
      </div>
      {error && (
        <p style={{ color: '#A32D2D', fontSize: 13, marginTop: 8 }}>{error}</p>
      )}
    </div>
  )
}
