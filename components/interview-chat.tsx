'use client'

import { useState, useRef, useEffect } from 'react'
import { roleById } from '@/lib/interview'

export function InterviewChat({ setup, onComplete }: { setup: any; onComplete: (transcript: string) => void }) {
  const [messages, setMessages] = useState<any[]>([])
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const startedRef = useRef(false)
  const scrollRef = useRef<HTMLDivElement>(null)
  const role = roleById(setup.roleId)

  // इंटरव्यू शुरू होते ही AI पहला सवाल पूछेगा
  useEffect(() => {
    if (startedRef.current) return
    startedRef.current = true

    const initialMsg = { role: 'user', content: 'I am ready to begin the interview.' }
    sendMessageToAI([initialMsg])
  }, [])

  // AI को मैसेज भेजने का फ़ंक्शन
  const sendMessageToAI = async (history: any[]) => {
    setIsLoading(true)
    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: history, setup }),
      })

      const data = await response.json()
      if (response.ok) {
        setMessages([...history, { role: 'assistant', content: data.content }])
      } else {
        console.error('Server error:', data.error)
      }
    } catch (err) {
      console.error('Network error:', err)
    } finally {
      setIsLoading(false)
    }
  }

  // यूज़र जब मैसेज टाइप करके भेजेगा
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim() || isLoading) return

    const userMsg = { role: 'user', content: input }
    const newHistory = [...messages, userMsg]
    setMessages(newHistory)
    setInput("")

    await sendMessageToAI(newHistory)
  }

  // ऑटो-स्क्रॉल
  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' })
  }, [messages, isLoading])

  return (
    <div className="flex flex-col h-screen max-w-4xl mx-auto p-4 bg-background text-foreground">
      <div className="flex items-center justify-between border-b pb-4 mb-4">
        <h2 className="text-xl font-bold">Interview for {role?.title || 'Candidate'}</h2>
        <button 
          onClick={() => onComplete(JSON.stringify(messages))}
          className="px-4 py-2 bg-red-600 text-white rounded-md text-sm hover:bg-red-700"
        >
          Finish & Evaluate
        </button>
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto space-y-4 pr-2 mb-4">
        {messages.filter(m => m.role !== 'system').map((m, idx) => (
          <div key={idx} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[80%] p-3 rounded-lg text-sm ${m.role === 'user' ? 'bg-blue-600 text-white' : 'bg-muted text-foreground'}`}>
              <p className="whitespace-pre-wrap">{m.content}</p>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-muted p-3 rounded-lg text-sm animate-pulse">Interviewer is typing...</div>
          </div>
        )}
      </div>

      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type your answer..."
          className="flex-1 p-3 border rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-blue-500"
          disabled={isLoading}
        />
        <button 
          type="submit" 
          disabled={isLoading || !input.trim()}
          className="px-6 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50"
        >
          Send
        </button>
      </form>
    </div>
  )
}