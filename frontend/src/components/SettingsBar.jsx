import React from 'react'

export default function SettingsBar({ model, models, systemPrompt, onModelChange, onSystemPromptChange, onNewSession }) {
  return (
    <div className="border-b border-gray-800 bg-gray-900 px-4 py-3 space-y-3">
      <div className="flex items-center gap-3 flex-wrap">
        <div className="flex items-center gap-2">
          <span className="text-xs text-gray-400 uppercase tracking-wider">Model</span>
          <select
            value={model}
            onChange={(e) => onModelChange(e.target.value)}
            className="bg-gray-800 border border-gray-700 text-sm rounded px-2 py-1 text-gray-200 focus:outline-none focus:border-blue-500"
          >
            {models.length === 0 && <option value="llama3">llama3</option>}
            {models.map((m) => (
              <option key={m} value={m}>{m}</option>
            ))}
          </select>
        </div>

        <button
          onClick={onNewSession}
          className="ml-auto text-xs bg-gray-800 hover:bg-gray-700 border border-gray-700 text-gray-300 px-3 py-1 rounded transition-colors"
        >
          New Session
        </button>
      </div>

      <div className="space-y-1">
        <div className="flex items-center justify-between">
          <span className="text-xs text-gray-400 uppercase tracking-wider">System Prompt</span>
          {systemPrompt && (
            <button
              onClick={() => onSystemPromptChange('')}
              className="text-xs text-red-400 hover:text-red-300 transition-colors"
            >
              Clear
            </button>
          )}
        </div>
        <textarea
          value={systemPrompt}
          onChange={(e) => onSystemPromptChange(e.target.value)}
          placeholder="Leave empty to send no system prompt (full model control)"
          rows={2}
          className="w-full bg-gray-800 border border-gray-700 text-sm rounded px-3 py-2 text-gray-200 placeholder-gray-600 resize-none focus:outline-none focus:border-blue-500 font-mono"
        />
      </div>
    </div>
  )
}
