import React, { useState, useRef, useEffect } from 'react'
import axios from 'axios'
import { API_BASE } from '../config'

interface Message {
  role: 'user' | 'ai'
  text: string
  sources?: string[]
}

interface ChatProps {
  filename: string
}

export default function Chat({ filename }: ChatProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'ai',
      text: `"${filename}" is ready. Ask me anything about it — I'll answer with page references.`,
    }
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, loading])

  const handleAsk = async () => {
    const question = input.trim()
    if (!question || loading) return
    setInput('')
    setMessages(m => [...m, { role: 'user', text: question }])
    setLoading(true)
    try {
      const { data } = await axios.post(`${API_BASE}/ask`, { question })
      setMessages(m => [...m, {
        role: 'ai',
        text: data.answer,
        sources: data.sources,
      }])
    } catch {
      setMessages(m => [...m, {
        role: 'ai',
        text: 'Something went wrong. Please check the backend is running.',
      }])
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      {/* Messages */}
      <div style={{
        flex: 1,
        overflowY: 'auto',
        padding: '1rem 0',
        display: 'flex',
        flexDirection: 'column',
        gap: 12,
      }}>
        {messages.map((m, i) => (
          <div key={i} style={{
            display: 'flex',
            justifyContent: m.role === 'user' ? 'flex-end' : 'flex-start',
          }}>
            <div style={{
              maxWidth: '78%',
              padding: '10px 14px',
              borderRadius: m.role === 'user' ? '12px 12px 2px 12px' : '12px 12px 12px 2px',
              background: m.role === 'user' ? '#185FA5' : '#fff',
              color: m.role === 'user' ? '#fff' : '#1a1a1a',
              fontSize: 14,
              lineHeight: 1.65,
              border: m.role === 'ai' ? '0.5px solid #d3d1c7' : 'none',
            }}>
              {m.text}
              {m.sources && m.sources.length > 0 && (
                <div style={{
                  marginTop: 8,
                  paddingTop: 8,
                  borderTop: '1px solid rgba(0,0,0,0.08)',
                  fontSize: 11,
                  color: m.role === 'user' ? 'rgba(255,255,255,0.75)' : '#888',
                }}>
                  Sources: {m.sources.join(' · ')}
                </div>
              )}
            </div>
          </div>
        ))}

        {loading && (
          <div style={{ display: 'flex', justifyContent: 'flex-start' }}>
            <div style={{
              padding: '10px 16px',
              borderRadius: '12px 12px 12px 2px',
              background: '#fff',
              border: '0.5px solid #d3d1c7',
              fontSize: 13,
              color: '#888',
            }}>
              Thinking...
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div style={{
        display: 'flex',
        gap: 8,
        paddingTop: 12,
        borderTop: '0.5px solid #d3d1c7',
      }}>
        <input
          type="text"
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && handleAsk()}
          placeholder="Ask a question about your document..."
          disabled={loading}
          style={{
            flex: 1,
            padding: '10px 14px',
            borderRadius: 8,
            border: '0.5px solid #d3d1c7',
            fontSize: 14,
            outline: 'none',
            background: '#fff',
          }}
        />
        <button
          onClick={handleAsk}
          disabled={loading || !input.trim()}
          style={{
            padding: '10px 18px',
            borderRadius: 8,
            border: 'none',
            background: loading || !input.trim() ? '#b5d4f4' : '#185FA5',
            color: '#fff',
            fontSize: 14,
            fontWeight: 500,
            cursor: loading || !input.trim() ? 'default' : 'pointer',
          }}
        >
          Ask
        </button>
      </div>
    </div>
  )
}
