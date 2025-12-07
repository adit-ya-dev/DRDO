// app/admin-ingestion/components/PipelineDashboard.tsx

"use client";

import { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from 'recharts';

interface PipelineRun {
  id: string;
  connector_id: string;
  connector_name: string;
  status: 'pending' | 'running' | 'completed' | 'failed' | 'cancelled';
  start_time: string;
  end_time: string | null;
  documents_processed: number;
  documents_queued: number;
  throughput: number;
  duration: number | null;
  cpu_usage: number;
  memory_usage: number;
  error_messages: string[];
}

interface ThroughputData {
  timestamp: string;
  documentsPerSecond: number;
}

function WarningInline() {
  return (
    <svg className="w-4 h-4 inline-block mr-2 text-red-400" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h17.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M12 9v4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M12 17h.01" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function PipelineDashboard() {
  const [runs, setRuns] = useState<PipelineRun[]>([]);
  const [throughputData, setThroughputData] = useState<ThroughputData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchPipelineData() {
      try {
        // Fetch pipeline runs
        const runsResponse = await fetch('/api/admin-ingestion/pipeline-runs');
        if (runsResponse.ok) {
          const runsData = await runsResponse.json();
          setRuns(runsData.runs || []);
        }

        // Fetch throughput data
        const throughputResponse = await fetch('/api/admin-ingestion/throughput');
        if (throughputResponse.ok) {
          const throughputDataResponse = await throughputResponse.json();
          setThroughputData(throughputDataResponse.data || []);
        }
      } catch (err) {
        console.error('Error fetching pipeline data:', err);
      } finally {
        setLoading(false);
      }
    }

    fetchPipelineData();

    // Refresh every 30 seconds
    const interval = setInterval(fetchPipelineData, 30000);
    return () => clearInterval(interval);
  }, []);

  const handleAction = async (runId: string, action: 'pause' | 'cancel' | 'retry') => {
    try {
      const response = await fetch(`/api/admin-ingestion/pipeline-runs/${runId}/${action}`, {
        method: 'POST'
      });

      if (!response.ok) throw new Error(`Failed to ${action} pipeline`);

      // Refresh data
      const runsResponse = await fetch('/api/admin-ingestion/pipeline-runs');
      if (runsResponse.ok) {
        const runsData = await runsResponse.json();
        setRuns(runsData.runs || []);
      }
    } catch (err) {
      console.error(`Error ${action} pipeline:`, err);
      alert(`Failed to ${action} pipeline`);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'running': return 'bg-blue-500/20 text-blue-400 border-blue-500/50';
      case 'completed': return 'bg-green-500/20 text-green-400 border-green-500/50';
      case 'failed': return 'bg-red-500/20 text-red-400 border-red-500/50';
      case 'cancelled': return 'bg-gray-500/20 text-gray-400 border-gray-500/50';
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/50';
    }
  };

  const formatDuration = (seconds: number | null) => {
    if (!seconds) return 'In Progress';
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = Math.floor(seconds % 60);
    if (hours > 0) return `${hours}h ${minutes}m`;
    if (minutes > 0) return `${minutes}m ${secs}s`;
    return `${secs}s`;
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center p-12">
        <div className="text-muted-foreground">Loading pipeline data...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Active Pipeline Runs */}
      <div className="bg-card rounded-xl border border-border p-6">
        <h2 className="text-xl font-semibold text-white mb-4">Active Pipeline Runs</h2>
        
        <div className="space-y-4">
          {runs.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              No active pipeline runs
            </div>
          ) : (
            runs.map((run) => (
              <div
                key={run.id}
                className="bg-background border border-border rounded-lg p-4 hover:border-blue-500/50 transition-colors"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <h3 className="font-medium text-white">{run.connector_name}</h3>
                    <span className={`px-2 py-1 text-xs font-medium rounded-full border ${getStatusColor(run.status)}`}>
                      {run.status}
                    </span>
                  </div>
                  <span className="text-sm text-muted-foreground">
                    Started {new Date(run.start_time).toLocaleTimeString()}
                  </span>
                </div>

                {/* Progress Bar */}
                {run.status === 'running' && (
                  <div className="mb-3">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs text-muted-foreground">Progress</span>
                      <span className="text-xs text-muted-foreground">
                        {run.documents_processed} / {run.documents_processed + run.documents_queued}
                      </span>
                    </div>
                    <div className="w-full bg-background rounded-full h-2">
                      <div
                        className="bg-blue-500 h-2 rounded-full transition-all duration-300"
                        style={{
                          width: `${(run.documents_processed / (run.documents_processed + run.documents_queued)) * 100}%`
                        }}
                      />
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  <div>
                    <p className="text-xs text-muted-foreground">Processed</p>
                    <p className="text-sm font-medium text-white">{run.documents_processed.toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Queued</p>
                    <p className="text-sm font-medium text-white">{run.documents_queued.toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Throughput</p>
                    <p className="text-sm font-medium text-white">{run.throughput.toFixed(2)} docs/s</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Duration</p>
                    <p className="text-sm font-medium text-white">
                      {formatDuration(run.duration)}
                    </p>
                  </div>
                </div>

                {/* Resource Usage */}
                <div className="grid grid-cols-2 gap-4 mt-3">
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-muted-foreground">CPU:</span>
                    <div className="flex-1 bg-background rounded-full h-2">
                      <div
                        className={`h-2 rounded-full ${run.cpu_usage > 80 ? 'bg-red-500' : run.cpu_usage > 60 ? 'bg-yellow-500' : 'bg-green-500'}`}
                        style={{ width: `${run.cpu_usage}%` }}
                      />
                    </div>
                    <span className="text-xs text-white">{run.cpu_usage}%</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-muted-foreground">Memory:</span>
                    <div className="flex-1 bg-background rounded-full h-2">
                      <div
                        className={`h-2 rounded-full ${run.memory_usage > 400 ? 'bg-red-500' : run.memory_usage > 300 ? 'bg-yellow-500' : 'bg-green-500'}`}
                        style={{ width: `${(run.memory_usage / 512) * 100}%` }}
                      />
                    </div>
                    <span className="text-xs text-white">{run.memory_usage}MB</span>
                  </div>
                </div>

                {/* Error Messages */}
                {run.error_messages && run.error_messages.length > 0 && (
                  <div className="mt-3 p-2 bg-red-500/10 border border-red-500/30 rounded-lg">
                    {run.error_messages.map((error, idx) => (
                      <p key={idx} className="text-xs text-red-400 flex items-center">
                        <WarningInline />
                        <span>{error}</span>
                      </p>
                    ))}
                  </div>
                )}

                {/* Actions */}
                {run.status === 'running' && (
                  <div className="flex gap-2 mt-3">
                    <button 
                      onClick={() => handleAction(run.id, 'pause')}
                      className="px-3 py-1 text-xs bg-yellow-500/20 text-yellow-400 border border-yellow-500/50 rounded hover:bg-yellow-500/30 transition-colors"
                    >
                      Pause
                    </button>
                    <button 
                      onClick={() => handleAction(run.id, 'cancel')}
                      className="px-3 py-1 text-xs bg-red-500/20 text-red-400 border border-red-500/50 rounded hover:bg-red-500/30 transition-colors"
                    >
                      Cancel
                    </button>
                  </div>
                )}

                {run.status === 'failed' && (
                  <div className="flex gap-2 mt-3">
                    <button 
                      onClick={() => handleAction(run.id, 'retry')}
                      className="px-3 py-1 text-xs bg-blue-500/20 text-blue-400 border border-blue-500/50 rounded hover:bg-blue-500/30 transition-colors"
                    >
                      Retry
                    </button>
                    <button className="px-3 py-1 text-xs text-muted-foreground border border-border rounded hover:bg-background transition-colors">
                      View Logs
                    </button>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      </div>

      {/* Throughput Chart */}
      {throughputData.length > 0 && (
        <div className="bg-card rounded-xl border border-border p-6">
          <h2 className="text-xl font-semibold text-white mb-4">Throughput (Last 24 Hours)</h2>
          <ResponsiveContainer width="100%" height={250}>
            <AreaChart data={throughputData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis 
                dataKey="timestamp"
                tickFormatter={(value) => new Date(value).getHours() + ':00'}
                stroke="#9CA3AF"
              />
              <YAxis stroke="#9CA3AF" />
              <Tooltip
                contentStyle={{ backgroundColor: '#1F2937', border: '1px solid #374151' }}
                labelStyle={{ color: '#9CA3AF' }}
                formatter={(value: number) => `${value.toFixed(2)}`}
              />
              <Area
                type="monotone"
                dataKey="documentsPerSecond"
                stroke="#3B82F6"
                fill="#3B82F6"
                fillOpacity={0.2}
                name="Docs/Second"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}