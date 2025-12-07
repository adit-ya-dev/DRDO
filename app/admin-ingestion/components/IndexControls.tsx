// app/admin-ingestion/components/IndexControls.tsx

"use client";

import { useState, useEffect } from 'react';

interface IndexOperation {
  id: string;
  type: 'reindex' | 'rebuild_embeddings' | 'purge' | 'optimize';
  status: 'pending' | 'running' | 'completed' | 'failed' | 'cancelled';
  start_time: string;
  end_time: string | null;
  affected_documents: number;
  progress: number;
  estimated_time_remaining: number | null;
  error_message: string | null;
}

interface IndexStats {
  total_documents: number;
  index_size_bytes: number;
  last_updated: string;
  avg_query_time_ms: number;
}

export default function IndexControls() {
  const [operations, setOperations] = useState<IndexOperation[]>([]);
  const [stats, setStats] = useState<IndexStats | null>(null);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [pendingOperation, setPendingOperation] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        // Fetch operations
        const opsResponse = await fetch('/api/admin-ingestion/index-operations');
        if (opsResponse.ok) {
          const opsData = await opsResponse.json();
          setOperations(opsData.operations || []);
        }

        // Fetch stats
        const statsResponse = await fetch('/api/admin-ingestion/metrics');
        if (statsResponse.ok) {
          const statsData = await statsResponse.json();
          setStats(statsData.metrics || null);
        }
      } catch (err) {
        console.error('Error fetching index data:', err);
      } finally {
        setLoading(false);
      }
    }

    fetchData();

    // Refresh every 10 seconds
    const interval = setInterval(fetchData, 10000);
    return () => clearInterval(interval);
  }, []);

  const operationTypes = [
    {
      id: 'reindex',
      name: 'Reindex Documents',
      description: 'Rebuild search index for all documents',
      estimatedTime: '1-2 hours',
      impact: 'low'
    },
    {
      id: 'rebuild_embeddings',
      name: 'Rebuild Embeddings',
      description: 'Regenerate vector embeddings for semantic search',
      estimatedTime: '3-4 hours',
      impact: 'medium'
    },
    {
      id: 'purge',
      name: 'Purge Stale Data',
      description: 'Remove outdated or orphaned documents',
      estimatedTime: '30 minutes',
      impact: 'high'
    },
    {
      id: 'optimize',
      name: 'Optimize Index',
      description: 'Defragment and optimize search performance',
      estimatedTime: '15 minutes',
      impact: 'low'
    }
  ];

  const handleStartOperation = (operationType: string) => {
    setPendingOperation(operationType);
    setShowConfirmModal(true);
  };

  const confirmOperation = async () => {
    if (!pendingOperation) return;

    try {
      const response = await fetch('/api/admin-ingestion/index-operations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: pendingOperation })
      });

      if (!response.ok) throw new Error('Failed to start operation');

      // Refresh operations list
      const opsResponse = await fetch('/api/admin-ingestion/index-operations');
      if (opsResponse.ok) {
        const opsData = await opsResponse.json();
        setOperations(opsData.operations || []);
      }

      setShowConfirmModal(false);
      setPendingOperation(null);
    } catch (err) {
      console.error('Error starting operation:', err);
      alert('Failed to start operation');
    }
  };

  const handleCancelOperation = async (operationId: string) => {
    try {
      const response = await fetch(`/api/admin-ingestion/index-operations/${operationId}/cancel`, {
        method: 'POST'
      });

      if (!response.ok) throw new Error('Failed to cancel operation');

      // Refresh operations
      const opsResponse = await fetch('/api/admin-ingestion/index-operations');
      if (opsResponse.ok) {
        const opsData = await opsResponse.json();
        setOperations(opsData.operations || []);
      }
    } catch (err) {
      console.error('Error canceling operation:', err);
      alert('Failed to cancel operation');
    }
  };

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case 'low': return 'text-green-400';
      case 'medium': return 'text-yellow-400';
      case 'high': return 'text-red-400';
      default: return 'text-gray-400';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-gray-500/20 text-gray-400 border-gray-500/50';
      case 'running': return 'bg-blue-500/20 text-blue-400 border-blue-500/50';
      case 'completed': return 'bg-green-500/20 text-green-400 border-green-500/50';
      case 'failed': return 'bg-red-500/20 text-red-400 border-red-500/50';
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/50';
    }
  };

  const formatTime = (seconds: number | null) => {
    if (!seconds) return '-';
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    if (hours > 0) return `${hours}h ${minutes}m`;
    return `${minutes}m`;
  };

  const formatBytes = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return (bytes / Math.pow(k, i)).toFixed(2) + ' ' + sizes[i];
  };

  function renderIcon(opId: string) {
    switch (opId) {
      case 'reindex':
        return (
          <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" aria-hidden>
            <path d="M21 12a9 9 0 10-9 9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M21 3v6h-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        );
      case 'rebuild_embeddings':
        return (
          <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" aria-hidden>
            <rect x="3" y="3" width="7" height="7" stroke="currentColor" strokeWidth="1.4" />
            <rect x="14" y="3" width="7" height="7" stroke="currentColor" strokeWidth="1.4" />
            <rect x="3" y="14" width="7" height="7" stroke="currentColor" strokeWidth="1.4" />
            <rect x="14" y="14" width="7" height="7" stroke="currentColor" strokeWidth="1.4" />
          </svg>
        );
      case 'purge':
        return (
          <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" aria-hidden>
            <path d="M3 6h18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            <path d="M8 6v12a2 2 0 002 2h4a2 2 0 002-2V6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M10 11v6M14 11v6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        );
      case 'optimize':
        return (
          <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" aria-hidden>
            <path d="M12 2v4M12 18v4M4.9 4.9l2.8 2.8M16.3 16.3l2.8 2.8M2 12h4M18 12h4M4.9 19.1l2.8-2.8M16.3 7.7l2.8-2.8" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="12" cy="12" r="3.2" stroke="currentColor" strokeWidth="1.3" />
          </svg>
        );
      default:
        return (
          <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" aria-hidden>
            <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.2" />
          </svg>
        );
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center p-12">
        <div className="text-muted-foreground">Loading index controls...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Operation Controls */}
      <div className="bg-card rounded-xl border border-border p-6">
        <h2 className="text-xl font-semibold text-white mb-4">Index Operations</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {operationTypes.map((operation) => (
            <div
              key={operation.id}
              className="bg-background border border-border rounded-lg p-4 hover:border-blue-500/50 transition-colors"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-md bg-muted/10 flex items-center justify-center text-white">
                    {renderIcon(operation.id)}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-medium text-white">{operation.name}</h3>
                    <p className="text-sm text-muted-foreground mt-1">{operation.description}</p>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between mt-4">
                <div className="flex items-center gap-4 text-xs">
                  <span className="text-muted-foreground">
                    Est. time: <span className="text-white">{operation.estimatedTime}</span>
                  </span>
                  <span className="text-muted-foreground">
                    Impact: <span className={getImpactColor(operation.impact)}>{operation.impact}</span>
                  </span>
                </div>
                <button
                  onClick={() => handleStartOperation(operation.id)}
                  className="px-3 py-1 text-sm bg-blue-600/20 text-blue-400 border border-blue-500/50 rounded hover:bg-blue-600/30 transition-colors"
                >
                  Start
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Index Statistics */}
        {stats && (
          <div className="mt-6 p-4 bg-background border border-border rounded-lg">
            <h3 className="text-sm font-medium text-white mb-3">Index Statistics</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div>
                <p className="text-xs text-muted-foreground">Total Documents</p>
                <p className="text-lg font-semibold text-white">{stats.total_documents.toLocaleString()}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Index Size</p>
                <p className="text-lg font-semibold text-white">{formatBytes(stats.index_size_bytes)}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Last Updated</p>
                <p className="text-lg font-semibold text-white">
                  {Math.floor((Date.now() - new Date(stats.last_updated).getTime()) / (1000 * 60 * 60))}h ago
                </p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Avg Query Time</p>
                <p className="text-lg font-semibold text-white">{stats.avg_query_time_ms}ms</p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Active Operations */}
      <div className="bg-card rounded-xl border border-border p-6">
        <h2 className="text-xl font-semibold text-white mb-4">Active Operations</h2>
        
        {operations.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            No active operations
          </div>
        ) : (
          <div className="space-y-3">
            {operations.map((operation) => (
              <div key={operation.id} className="bg-background border border-border rounded-lg p-4">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <h3 className="font-medium text-white capitalize">
                      {operation.type.replace(/_/g, ' ')}
                    </h3>
                    <span className={`px-2 py-1 text-xs font-medium rounded-full border ${getStatusColor(operation.status)}`}>
                      {operation.status}
                    </span>
                  </div>
                  <span className="text-sm text-muted-foreground">
                    Started {new Date(operation.start_time).toLocaleTimeString()}
                  </span>
                </div>

                {(operation.status === 'running' || operation.status === 'pending') && (
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-muted-foreground">
                        Documents: {operation.affected_documents.toLocaleString()}
                      </span>
                      <span className="text-muted-foreground">
                        {operation.progress}%
                      </span>
                    </div>
                    <div className="w-full bg-card rounded-full h-2">
                      <div
                        className="bg-blue-500 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${operation.progress}%` }}
                      />
                    </div>
                    {operation.estimated_time_remaining && (
                      <p className="text-xs text-muted-foreground">
                        Est. time remaining: {formatTime(operation.estimated_time_remaining)}
                      </p>
                    )}
                  </div>
                )}

                {operation.status === 'completed' && (
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-green-400">
                      ✓ Completed - {operation.affected_documents.toLocaleString()} documents processed
                    </p>
                  </div>
                )}

                {operation.status === 'running' && (
                  <div className="flex gap-2 mt-3">
                    <button 
                      onClick={() => handleCancelOperation(operation.id)}
                      className="px-3 py-1 text-xs bg-red-500/20 text-red-400 border border-red-500/50 rounded hover:bg-red-500/30 transition-colors"
                    >
                      Cancel
                    </button>
                  </div>
                )}

                {operation.error_message && (
                  <div className="mt-3 p-2 bg-red-500/10 border border-red-500/30 rounded-lg">
                    <p className="text-xs text-red-400">{operation.error_message}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Confirmation Modal */}
      {showConfirmModal && pendingOperation && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-card border border-border rounded-xl p-6 max-w-md">
            <h3 className="text-lg font-semibold text-white mb-4">Confirm Operation</h3>
            <p className="text-muted-foreground mb-6">
              Are you sure you want to start the {pendingOperation.replace(/_/g, ' ')} operation? 
              This may affect search performance temporarily.
            </p>
            <div className="flex gap-3 justify-end">
              <button
                onClick={() => setShowConfirmModal(false)}
                className="px-4 py-2 text-muted-foreground border border-border rounded-lg hover:bg-background transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={confirmOperation}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Start Operation
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}