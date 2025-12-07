// app/admin-ingestion/components/PipelineMetricsCard.tsx

"use client";

import { useState, useEffect } from 'react';
import { createClient } from '@/lib/supabase/client';

interface PipelineMetrics {
  total_runs: number;
  successful_runs: number;
  failed_runs: number;
  total_documents_processed: number;
  avg_throughput: number;
  active_jobs: number;
  error_rate: number;
}

export default function PipelineMetricsCard() {
  const [metrics, setMetrics] = useState<PipelineMetrics | null>(null);
  const [processingRate, setProcessingRate] = useState(0);
  const [queueDepth, setQueueDepth] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchMetrics() {
      try {
        const supabase = createClient();

        // Fetch pipeline metrics from the view
        const { data: metricsData } = await supabase
          .from('pipeline_metrics')
          .select('*')
          .single();

        if (metricsData) {
          setMetrics(metricsData);
        }

        // Get processing rate (documents processed in last hour)
        const oneHourAgo = new Date();
        oneHourAgo.setHours(oneHourAgo.getHours() - 1);

        const { data: recentRuns } = await supabase
          .from('pipeline_runs')
          .select('documents_processed')
          .gte('start_time', oneHourAgo.toISOString());

        if (recentRuns) {
          const rate = recentRuns.reduce((sum, run) => sum + run.documents_processed, 0);
          setProcessingRate(rate);
        }

        // Get queue depth (total queued documents in running pipelines)
        const { data: runningPipelines } = await supabase
          .from('pipeline_runs')
          .select('documents_queued')
          .eq('status', 'running');

        if (runningPipelines) {
          const depth = runningPipelines.reduce((sum, run) => sum + run.documents_queued, 0);
          setQueueDepth(depth);
        }
      } catch (err) {
        console.error('Error fetching metrics:', err);
      } finally {
        setLoading(false);
      }
    }

    fetchMetrics();

    // Refresh every 30 seconds
    const interval = setInterval(fetchMetrics, 30000);
    return () => clearInterval(interval);
  }, []);

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="bg-card border border-border rounded-xl p-6 animate-pulse">
            <div className="h-4 bg-muted rounded w-1/2 mb-2"></div>
            <div className="h-8 bg-muted rounded w-3/4"></div>
          </div>
        ))}
      </div>
    );
  }

  if (!metrics) {
    return (
      <div className="bg-red-500/10 border border-red-500/50 rounded-lg p-4 text-red-400">
        Failed to load metrics
      </div>
    );
  }

  const successRate = metrics.total_runs > 0
    ? ((metrics.successful_runs / metrics.total_runs) * 100).toFixed(1)
    : '0.0';

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {/* Total Documents */}
      <div className="bg-card border border-border rounded-xl p-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-muted-foreground">Total Documents</span>
          <span className="text-2xl">📄</span>
        </div>
        <p className="text-2xl font-bold text-white">
          {metrics.total_documents_processed >= 1000000
            ? `${(metrics.total_documents_processed / 1000000).toFixed(1)}M`
            : metrics.total_documents_processed >= 1000
            ? `${(metrics.total_documents_processed / 1000).toFixed(1)}K`
            : metrics.total_documents_processed}
        </p>
        <p className="text-xs text-green-400 mt-2">
          +{processingRate.toLocaleString()}/hour
        </p>
      </div>

      {/* Success Rate */}
      <div className="bg-card border border-border rounded-xl p-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-muted-foreground">Success Rate</span>
          <span className="text-2xl">✅</span>
        </div>
        <p className="text-2xl font-bold text-white">{successRate}%</p>
        <p className="text-xs text-muted-foreground mt-2">
          {metrics.successful_runs}/{metrics.total_runs} runs
        </p>
      </div>

      {/* Queue Depth */}
      <div className="bg-card border border-border rounded-xl p-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-muted-foreground">Queue Depth</span>
          <span className="text-2xl">⏳</span>
        </div>
        <p className="text-2xl font-bold text-white">
          {queueDepth.toLocaleString()}
        </p>
        <p className="text-xs text-muted-foreground mt-2">
          {metrics.active_jobs} active jobs
        </p>
      </div>

      {/* Error Rate */}
      <div className="bg-card border border-border rounded-xl p-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-muted-foreground">Error Rate</span>
          <span className="text-2xl">⚠️</span>
        </div>
        <p className={`text-2xl font-bold ${Number(metrics.error_rate) > 5 ? 'text-red-400' : 'text-white'}`}>
          {Number(metrics.error_rate).toFixed(1)}%
        </p>
        <p className="text-xs text-muted-foreground mt-2">
          {metrics.failed_runs} failed runs
        </p>
      </div>
    </div>
  );
}