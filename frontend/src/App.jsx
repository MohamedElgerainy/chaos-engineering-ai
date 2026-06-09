import React, { useState, useEffect, useCallback } from 'react'
import SettingsBar from './components/SettingsBar.jsx'
import ChatPanel from './components/ChatPanel.jsx'
import LogPanel from './components/LogPanel.jsx'

function newSessionId() {
  return crypto.randomUUID()
}

export default function App() {
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [systemPrompt, setSystemPrompt] = useState('')
  const [model, setModel] = useState('llama3')
  const [models, setModels] = useState([])
  const [logs, setLogs] = useState([])
  const [loading, setLoading] = useState(false)
  const [sessionId, setSessionId] = useState(newSessionId)
  const [activeTab, setActiveTab] = useState('chat')

  const fetchModels = useCallback(async () => {
    const res = await fetch('/api/models')
    if (res.ok) {
      const data = await res.json()
      if (data.length > 0) {
        setModels(data)
        setModel(data[0])
      }
    }
  }, [])

  const fetchLogs = useCallback(async () => {
    const res = await fetch('/api/logs')
    if (res.ok) setLogs(await res.json())
  }, [])

  useEffect(() => {
    fetchModels()
    fetchLogs()
  }, [fetchModels, fetchLogs])

  const handleSend = async () => {
    if (!input.trim() || loading) return
    const userMessage = input.trim()
    setInput('')
    setMessages((prev) => [...prev, { role: 'user', content: userMessage }])
    setLoading(true)

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: userMessage,
          system_prompt: systemPrompt || null,
          model,
          session_id: sessionId,
        }),
      })

      if (!res.ok) {
        const err = await res.json()
        setMessages((prev) => [
          ...prev,
          { role: 'assistant', content: `Error: ${err.detail}` },
        ])
        return
      }

      const data = await res.json()
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: data.response,
          meta: { model: data.model, response_time_ms: data.response_time_ms, log_id: data.log_id },
        },
      ])
      fetchLogs()
    } catch (e) {
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', content: `Network error: ${e.message}` },
      ])
    } finally {
      setLoading(false)
    }
  }

  const handleNewSession = () => {
    setMessages([])
    setSessionId(newSessionId())
  }

  const handleClearLogs = async () => {
    if (!confirm('Delete all logs?')) return
    await fetch('/api/logs', { method: 'DELETE' })
    setLogs([])
  }

  return (
    <div className="h-screen flex flex-col overflow-hidden">
      <header className="flex items-center justify-between px-4 py-3 bg-gray-900 border-b border-gray-800 shrink-0">
        <div className="flex items-center gap-2">
          <span className="text-lg font-bold text-white">⚡ Chaos AI</span>
          <span className="text-xs text-gray-500 border border-gray-700 rounded px-1.5 py-0.5">Playground</span>
        </div>
        <div className="flex gap-1">
          {['chat', 'logs'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`text-sm px-3 py-1 rounded capitalize transition-colors ${
                activeTab === tab
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-400 hover:text-gray-200'
              }`}
            >
              {tab}
              {tab === 'logs' && logs.length > 0 && (
                <span className="ml-1 text-xs bg-gray-700 px-1 rounded">{logs.length}</span>
              )}
            </button>
          ))}
        </div>
      </header>

      <SettingsBar
        model={model}
        models={models}
        systemPrompt={systemPrompt}
        onModelChange={setModel}
        onSystemPromptChange={setSystemPrompt}
        onNewSession={handleNewSession}
      />

      <main className="flex-1 overflow-hidden">
        {activeTab === 'chat' ? (
          <ChatPanel
            messages={messages}
            loading={loading}
            input={input}
            onInputChange={setInput}
            onSend={handleSend}
          />
        ) : (
          <LogPanel
            logs={logs}
            onRefresh={fetchLogs}
            onClear={handleClearLogs}
          />
        )}
      </main>
    </div>
  )
}
