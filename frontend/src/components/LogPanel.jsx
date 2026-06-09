import React, { useState } from 'react'

function LogEntry({ log }) {
  const [expanded, setExpanded] = useState(false)

  return (
    <div className="border border-gray-800 rounded-lg overflow-hidden">
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full text-left px-3 py-2 bg-gray-900 hover:bg-gray-800 transition-colors"
      >
        <div className="flex items-center justify-between">
          <span className="text-xs text-gray-400 font-mono truncate max-w-[60%]">{log.user_message}</span>
          <div className="flex items-center gap-2 shrink-0 ml-2">
            <span className="text-xs bg-gray-800 border border-gray-700 text-gray-400 px-1.5 py-0.5 rounded">{log.model}</span>
            <span className="text-xs text-gray-600">{log.response_time_ms}ms</span>
            <span className="text-gray-600 text-xs">{expanded ? '▲' : '▼'}</span>
          </div>
        </div>
        <div className="text-xs text-gray-600 mt-0.5">
          {new Date(log.created_at).toLocaleString()} · #{log.id}
        </div>
      </button>

      {expanded && (
        <div className="px-3 py-2 space-y-2 bg-gray-950 border-t border-gray-800 text-xs font-mono">
          {log.system_prompt && (
            <div>
              <div className="text-yellow-600 mb-1">SYSTEM</div>
              <div className="text-gray-400 whitespace-pre-wrap">{log.system_prompt}</div>
            </div>
          )}
          <div>
            <div className="text-blue-500 mb-1">USER</div>
            <div className="text-gray-300 whitespace-pre-wrap">{log.user_message}</div>
          </div>
          <div>
            <div className="text-green-500 mb-1">ASSISTANT</div>
            <div className="text-gray-300 whitespace-pre-wrap">{log.assistant_response}</div>
          </div>
        </div>
      )}
    </div>
  )
}

export default function LogPanel({ logs, onRefresh, onClear }) {
  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-800">
        <span className="text-sm font-medium text-gray-300">Logs <span className="text-gray-600 text-xs ml-1">({logs.length})</span></span>
        <div className="flex gap-2">
          <button
            onClick={onRefresh}
            className="text-xs text-gray-400 hover:text-gray-200 transition-colors"
          >
            Refresh
          </button>
          <button
            onClick={onClear}
            className="text-xs text-red-500 hover:text-red-400 transition-colors"
          >
            Clear All
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-3 space-y-2">
        {logs.length === 0 && (
          <div className="text-center text-gray-700 mt-8 text-sm">No logs yet</div>
        )}
        {logs.map((log) => (
          <LogEntry key={log.id} log={log} />
        ))}
      </div>
    </div>
  )
}
