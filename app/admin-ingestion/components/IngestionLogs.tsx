// app/admin-ingestion/components/IngestionLogs.tsx

"use client";

import { useState, useEffect } from 'react';

interface IngestionLog {
  id: string;
  timestamp: string;
  level: 'info' | 'warning' | 'error';
  connector_id: string | null;
  message: string;
  details: any;
  document_id: string | null;
  retryable: boolean;
  retry_count: number;
  max_retries: number;
}

interface IngestionLogsProps {
  limit?: number;
}

function renderLevelIcon(level: string) {
  switch (level) {
    case 'info':
      return (
        <svg className="w-5 h-5 text-blue-400" viewBox="0 0 24 24" fill="none" aria-hidden>
          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.4" />
          <path d="M11.25 10.5h1.5v5.25h-1.5zM12 8.25h.01" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'warning':
      return (
        <svg className="w-5 h-5 text-yellow-400" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h17.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M12 9v4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M12 17h.01" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'error':
      return (
        <svg className="w-5 h-5 text-red-400" viewBox="0 0 24 24" fill="none" aria-hidden>
          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.4" />
          <path d="M15 9l-6 6M9 9l6 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    default:
      return (
        <svg className="w-5 h-5 text-gray-400" viewBox="0 0 24 24" fill="none" aria-hidden>
          <rect x="3" y="4" width="18" height="16" rx="2" stroke="currentColor" strokeWidth="1.2" />
          <path d="M8 8h8M8 12h6" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      );
  }
}

function RefreshIcon() {
  return (
    <svg className="w-4 h-4 inline-block mr-2" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M20 12a8 8 0 10-15.5 3.5L3 20" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M21 15v6h-6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function PauseIcon() {
  return (
    <svg className="w-4 h-4 inline-block mr-2" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M6 5h3v14H6zM15 5h3v14h-3z" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function IngestionLogs({ limit }: IngestionLogsProps) {
  const [logs, setLogs] = useState<IngestionLog[]>([]);
  const [filterLevel, setFilterLevel] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [autoRefresh, setAutoRefresh] = useState(true);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchLogs() {
      try {
        const params = new URLSearchParams();
        if (filterLevel !== 'all') {
          params.append('level', filterLevel);
        }
        if (limit) {
          params.append('limit', limit.toString());
        }

        const response = await fetch(`/api/admin-ingestion/logs?${params}`);
        if (response.ok) {
          const data = await response.json();
          setLogs(data.logs || []);
        }
      } catch (err) {
        console.error('Error fetching logs:', err);
      } finally {
        setLoading(false);
      }
    }

    fetchLogs();

    if (autoRefresh) {
      const interval = setInterval(fetchLogs, 5000);
      return () => clearInterval(interval);
    }
  }, [filterLevel, limit, autoRefresh]);

  const handleRetry = async (logId: string) => {
    try {
      const response = await fetch(`/api/admin-ingestion/logs/${logId}/retry`, {
        method: 'POST'
      });

      if (response.ok) {
        alert('Retry initiated successfully');
      }
    } catch (err) {
      console.error('Error retrying operation:', err);
      alert('Failed to retry operation');
    }
  };

  const filteredLogs = logs.filter(log => {
    const matchesSearch = log.message.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         (log.connector_id && log.connector_id.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesSearch;
  });

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'info': return 'text-blue-400';
      case 'warning': return 'text-yellow-400';
      case 'error': return 'text-red-400';
      default: return 'text-gray-400';
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center p-12">
        <div className="text-muted-foreground">Loading logs...</div>
      </div>
    );
  }

  return (
    <div className="bg-card rounded-xl border border-border p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold text-white">
          {limit ? 'Recent Logs' : 'Ingestion Logs'}
        </h2>
        <div className="flex items-center gap-3">
          {!limit && (
            <>
              <input
                type="text"
                placeholder="Search logs..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="px-3 py-1 bg-background border border-border rounded text-sm text-white placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <select
                value={filterLevel}
                onChange={(e) => setFilterLevel(e.target.value)}
                className="px-3 py-1 bg-background border border-border rounded text-sm text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="all">All Levels</option>
                <option value="info">Info</option>
                <option value="warning">Warning</option>
                <option value="error">Error</option>
              </select>
              <button
                onClick={() => setAutoRefresh(!autoRefresh)}
                className={`px-3 py-1 text-sm border rounded transition-colors flex items-center ${
                  autoRefresh
                    ? 'bg-green-500/20 text-green-400 border-green-500/50 hover:bg-green-500/30'
                    : 'bg-gray-500/20 text-gray-400 border-gray-500/50 hover:bg-gray-500/30'
                }`}
                aria-pressed={autoRefresh}
                aria-label={autoRefresh ? 'Auto refresh enabled' : 'Auto refresh paused'}
              >
                {autoRefresh ? <RefreshIcon /> : <PauseIcon />}
                {autoRefresh ? 'Auto' : 'Paused'}
              </button>
            </>
          )}
          {limit && (
            <a href="/admin-ingestion?tab=logs" className="text-sm text-blue-400 hover:text-blue-300 transition-colors">
              View All →
            </a>
          )}
        </div>
      </div>

      <div className="space-y-2 max-h-[600px] overflow-y-auto">
        {filteredLogs.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            No logs found
          </div>
        ) : (
          filteredLogs.map((log) => (
            <div
              key={log.id}
              className="bg-background border border-border rounded-lg p-3 hover:border-blue-500/30 transition-colors"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-3 flex-1">
                  <span className="mt-0.5">{renderLevelIcon(log.level)}</span>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-1">
                      <span className={`text-xs font-medium ${getLevelColor(log.level)}`}>
                        {log.level.toUpperCase()}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        {new Date(log.timestamp).toLocaleTimeString()}
                      </span>
                      {log.connector_id && (
                        <span className="text-xs text-muted-foreground">
                          {log.connector_id}
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-white">{log.message}</p>
                    
                    {log.details && (
                      <details className="mt-2">
                        <summary className="text-xs text-muted-foreground cursor-pointer hover:text-white">
                          View Details
                        </summary>
                        <pre className="mt-2 p-2 bg-card rounded text-xs text-gray-300 overflow-x-auto">
                          {JSON.stringify(log.details, null, 2)}
                        </pre>
                      </details>
                    )}

                    {log.document_id && (
                      <p className="text-xs text-muted-foreground mt-1">
                        Document: {log.document_id}
                      </p>
                    )}
                  </div>
                </div>

                {log.level === 'error' && log.retryable && log.retry_count < log.max_retries && (
                  <button
                    onClick={() => handleRetry(log.id)}
                    className="px-2 py-1 text-xs bg-blue-500/20 text-blue-400 border border-blue-500/50 rounded hover:bg-blue-500/30 transition-colors"
                  >
                    Retry ({log.retry_count}/{log.max_retries})
                  </button>
                )}
              </div>
            </div>
          ))
        )}
      </div>

      {!limit && (
        <div className="mt-4 flex items-center justify-between">
          <p className="text-xs text-muted-foreground">
            Showing {filteredLogs.length} logs
          </p>
          <button className="px-3 py-1 text-sm text-muted-foreground border border-border rounded hover:bg-background transition-colors">
            Export Logs
          </button>
        </div>
      )}
    </div>
  );
}