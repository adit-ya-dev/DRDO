// app/alerts/components/AlertsHeader.tsx
'use client';

import { useState, useEffect } from 'react';
import {
  AlertCircle,
  Bell,
  BellOff,
  Plus,
  Settings,
  TrendingUp,
  TrendingDown,
} from 'lucide-react';

interface AlertMetrics {
  total_alerts: number;
  active_alerts: number;
  muted_alerts: number;
  triggers_last_24h: number;
  triggers_last_7d: number;
  success_rate: number;
  avg_response_time: number;
  signal_to_noise_ratio: number;
}

interface AlertsHeaderProps {
  onCreateAlert: () => void;
  onOpenSettings: () => void;
}

export default function AlertsHeader({
  onCreateAlert,
  onOpenSettings,
}: AlertsHeaderProps) {
  const [metrics, setMetrics] = useState<AlertMetrics | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    async function fetchMetrics() {
      try {
        setError(false);
        const response = await fetch('/api/alerts/metrics');
        if (!response.ok) throw new Error('Failed to fetch');
        const data = await response.json();
        setMetrics(data.metrics ?? data);
      } catch (err) {
        console.error('Error fetching alert metrics:', err);
        setError(true);
      } finally {
        setLoading(false);
      }
    }

    fetchMetrics();
    const interval = setInterval(fetchMetrics, 30_000);
    return () => clearInterval(interval);
  }, []);

  // Safe access helpers
  const safe = (value: number | undefined, fallback: string | number = '—') =>
    value != null ? value : fallback;

  return (
    <div className="space-y-6">
      <HeaderContent onCreateAlert={onCreateAlert} onOpenSettings={onOpenSettings} />

      {loading && <MetricsSkeleton />}

      {error && !loading && <MetricsError onRetry={() => window.location.reload()} />}

      {/* Only render cards when we have valid metrics */}
      {!loading && !error && metrics && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <MetricCard
            icon={<Bell className="h-5 w-5" />}
            label="Total Alerts"
            value={safe(metrics.total_alerts, 0).toLocaleString()}
            subValue={`${safe(metrics.active_alerts, 0)} active`}
            trend="neutral"
          />
          <MetricCard
            icon={<AlertCircle className="h-5 w-5" />}
            label="Triggers (24h)"
            value={safe(metrics.triggers_last_24h, 0).toLocaleString()}
            subValue={`${safe(metrics.triggers_last_7d, 0).toLocaleString()} this week`}
            trend="up"
          />
          <MetricCard
            icon={<Bell className="h-5 w-5" />}
            label="Success Rate"
            value={`${safe(metrics.success_rate, 0).toFixed(1)}%`}
            subValue={`${safe(metrics.avg_response_time, 0)}m avg response`}
            trend={
              safe(metrics.success_rate, 0) >= 95
                ? 'positive'
                : safe(metrics.success_rate, 0) >= 80
                  ? 'neutral'
                  : 'negative'
            }
          />
          <MetricCard
            icon={<BellOff className="h-5 w-5" />}
            label="Signal/Noise Ratio"
            value={`${Math.round(safe(metrics.signal_to_noise_ratio, 0) * 100)}%`}
            subValue={`${safe(metrics.muted_alerts, 0)} muted`}
            trend="positive"
          />
        </div>
      )}
    </div>
  );
}

/* ====================== Sub-Components ====================== */

function HeaderContent({
  onCreateAlert,
  onOpenSettings,
}: {
  onCreateAlert: () => void;
  onOpenSettings: () => void;
}) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Alerts & Monitoring</h1>
        <p className="text-muted-foreground mt-1">
          Automated monitoring with flexible delivery
        </p>
      </div>
      <div className="flex items-center gap-2">
        <button
          onClick={onOpenSettings}
          aria-label="Alert settings"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-border hover:bg-accent transition-colors"
        >
          <Settings className="h-4 w-4" />
          <span className="hidden sm:inline">Settings</span>
        </button>
        <button
          onClick={onCreateAlert}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors font-medium"
        >
          <Plus className="h-4 w-4" />
          <span>Create Alert</span>
        </button>
      </div>
    </div>
  );
}

function MetricsSkeleton() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {Array.from({ length: 4 }).map((_, i) => (
        <div
          key={i}
          className="rounded-lg border border-border bg-card p-4 animate-pulse"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="h-5 w-5 bg-muted rounded-full" />
            <div className="h-3 w-20 bg-muted rounded" />
          </div>
          <div className="space-y-2">
            <div className="h-9 w-24 bg-muted rounded" />
            <div className="h-4 w-32 bg-muted rounded" />
          </div>
        </div>
      ))}
    </div>
  );
}

function MetricsError({ onRetry }: { onRetry: () => void }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-red-500/10 dark:bg-red-900/20 border border-red-500/50 rounded-lg p-5">
      <div className="flex items-center gap-3 text-red-400">
        <AlertCircle className="h-6 w-6 flex-shrink-0" />
        <div>
          <p className="font-semibold">Failed to load alert metrics</p>
          <p className="text-sm opacity-80 mt-1">
            Check your connection or try again later
          </p>
        </div>
      </div>
      <button
        onClick={onRetry}
        className="px-4 py-2 bg-red-500/20 hover:bg-red-500/30 text-red-400 rounded-md text-sm font-medium transition-colors"
      >
        Retry
      </button>
    </div>
  );
}

interface MetricCardProps {
  icon: React.ReactNode;
  label: string;
  value: string | number;
  subValue: string;
  trend: 'up' | 'down' | 'positive' | 'negative' | 'neutral';
}

function MetricCard({ icon, label, value, subValue, trend }: MetricCardProps) {
  const trendConfig = {
    up: { icon: <TrendingUp className="h-3 w-3" />, color: 'text-blue-400' },
    down: { icon: <TrendingDown className="h-3 w-3" />, color: 'text-orange-400' },
    positive: { icon: <TrendingUp className="h-3 w-3" />, color: 'text-green-400' },
    negative: { icon: <TrendingDown className="h-3 w-3" />, color: 'text-red-400' },
    neutral: { icon: null, color: 'text-muted-foreground' },
  };

  const { icon: trendIcon, color } = trendConfig[trend];

  return (
    <div className="rounded-lg border border-border bg-card p-4 hover:bg-accent/50 transition-colors">
      <div className="flex items-center justify-between mb-2">
        <div className="text-muted-foreground">{icon}</div>
        {trendIcon ? (
          <div className={`flex items-center gap-1 text-xs font-medium ${color}`}>
            {trendIcon}
            <span>{subValue}</span>
          </div>
        ) : (
          <span className={`text-xs font-medium ${color}`}>{subValue}</span>
        )}
      </div>
      <div className="space-y-1">
        <div className="text-2xl font-bold">{value}</div>
        <p className="text-sm text-muted-foreground">{label}</p>
      </div>
    </div>
  );
}