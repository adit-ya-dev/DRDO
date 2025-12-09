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

/* ====================== TYPES ====================== */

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

/* ====================== MOCK DATA ====================== */

const MOCK_METRICS: AlertMetrics = {
  total_alerts: 42,
  active_alerts: 28,
  muted_alerts: 6,
  triggers_last_24h: 19,
  triggers_last_7d: 112,
  success_rate: 93.8,
  avg_response_time: 4.6,
  signal_to_noise_ratio: 0.87,
};

/* ====================== MAIN ====================== */

export default function AlertsHeader({
  onCreateAlert,
  onOpenSettings,
}: AlertsHeaderProps) {
  const [metrics, setMetrics] = useState<AlertMetrics | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    function loadMockMetrics() {
      setLoading(true);
      setError(false);

      // Simulate API delay
      setTimeout(() => {
        setMetrics(MOCK_METRICS);
        setLoading(false);
      }, 600);
    }

    loadMockMetrics();
  }, []);

  return (
    <div className="space-y-6">
      <HeaderContent
        onCreateAlert={onCreateAlert}
        onOpenSettings={onOpenSettings}
      />

      {loading && <MetricsSkeleton />}

      {error && !loading && (
        <MetricsError onRetry={() => window.location.reload()} />
      )}

      {!loading && !error && metrics && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <MetricCard
            icon={<Bell className="h-5 w-5" />}
            label="Total Alerts"
            value={metrics.total_alerts}
            subValue={`${metrics.active_alerts} active`}
            trend="neutral"
          />

          <MetricCard
            icon={<AlertCircle className="h-5 w-5" />}
            label="Triggers (24h)"
            value={metrics.triggers_last_24h}
            subValue={`${metrics.triggers_last_7d} this week`}
            trend="up"
          />

          <MetricCard
            icon={<Bell className="h-5 w-5" />}
            label="Success Rate"
            value={`${metrics.success_rate.toFixed(1)}%`}
            subValue={`${metrics.avg_response_time}m avg`}
            trend={
              metrics.success_rate >= 95
                ? 'positive'
                : metrics.success_rate >= 80
                  ? 'neutral'
                  : 'negative'
            }
          />

          <MetricCard
            icon={<BellOff className="h-5 w-5" />}
            label="Signal / Noise"
            value={`${Math.round(metrics.signal_to_noise_ratio * 100)}%`}
            subValue={`${metrics.muted_alerts} muted`}
            trend="positive"
          />
        </div>
      )}
    </div>
  );
}

/* ====================== HEADER ====================== */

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
        <h1 className="text-3xl font-bold tracking-tight">
          Alerts & Monitoring
        </h1>
        <p className="text-muted-foreground mt-1">
          Automated monitoring with flexible delivery
        </p>
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={onOpenSettings}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-border hover:bg-accent transition-colors"
        >
          <Settings className="h-4 w-4" />
          <span className="hidden sm:inline">Settings</span>
        </button>

        <button
          onClick={onCreateAlert}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 font-medium"
        >
          <Plus className="h-4 w-4" />
          <span>Create Alert</span>
        </button>
      </div>
    </div>
  );
}

/* ====================== UI STATES ====================== */

function MetricsSkeleton() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {Array.from({ length: 4 }).map((_, i) => (
        <div
          key={i}
          className="rounded-lg border border-border bg-card p-4 animate-pulse"
        >
          <div className="h-5 w-5 bg-muted rounded mb-4" />
          <div className="h-8 w-20 bg-muted rounded mb-2" />
          <div className="h-4 w-28 bg-muted rounded" />
        </div>
      ))}
    </div>
  );
}

function MetricsError({ onRetry }: { onRetry: () => void }) {
  return (
    <div className="flex items-center justify-between gap-4 border border-red-500/40 bg-red-500/10 rounded-lg p-5">
      <div className="flex items-center gap-3 text-red-400">
        <AlertCircle className="h-6 w-6" />
        <div>
          <p className="font-semibold">Failed to load metrics</p>
          <p className="text-sm opacity-80">
            Please try again later
          </p>
        </div>
      </div>

      <button
        onClick={onRetry}
        className="px-4 py-2 rounded-md bg-red-500/20 hover:bg-red-500/30 text-red-400 text-sm font-medium"
      >
        Retry
      </button>
    </div>
  );
}

/* ====================== METRIC CARD ====================== */

interface MetricCardProps {
  icon: React.ReactNode;
  label: string;
  value: string | number;
  subValue: string;
  trend: 'up' | 'down' | 'positive' | 'negative' | 'neutral';
}

function MetricCard({
  icon,
  label,
  value,
  subValue,
  trend,
}: MetricCardProps) {
  const trendConfig = {
    up: { icon: <TrendingUp className="h-3 w-3" />, color: 'text-blue-400' },
    down: {
      icon: <TrendingDown className="h-3 w-3" />,
      color: 'text-orange-400',
    },
    positive: {
      icon: <TrendingUp className="h-3 w-3" />,
      color: 'text-green-400',
    },
    negative: {
      icon: <TrendingDown className="h-3 w-3" />,
      color: 'text-red-400',
    },
    neutral: { icon: null, color: 'text-muted-foreground' },
  };

  const { icon: trendIcon, color } = trendConfig[trend];

  return (
    <div className="rounded-lg border border-border bg-card p-4 hover:bg-accent/50 transition-colors">
      <div className="flex items-center justify-between mb-2">
        <div className="text-muted-foreground">{icon}</div>
        <div className={`flex items-center gap-1 text-xs font-medium ${color}`}>
          {trendIcon}
          <span>{subValue}</span>
        </div>
      </div>

      <div>
        <div className="text-2xl font-bold">{value}</div>
        <p className="text-sm text-muted-foreground">{label}</p>
      </div>
    </div>
  );// app/alerts/components/AlertsHeader.tsx
  'use client';

  import { Bell, AlertCircle, BellOff, Settings, Plus } from 'lucide-react';

  interface AlertsHeaderProps {
    onCreateAlert: () => void;
    onOpenSettings: () => void;
  }

  export default function AlertsHeader({ onCreateAlert, onOpenSettings }: AlertsHeaderProps) {
    return (
      <div className="space-y-10 pb-8">
        {/* Top: Title + Buttons */}
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-4xl font-bold tracking-tight text-foreground">
              Alerts & Monitoring
            </h1>
            <p className="mt-2 text-lg text-muted-foreground">
              Automated monitoring with flexible delivery
            </p>
          </div>

          <div className="flex items-center gap-4">
            {/* Settings Button */}
            <button
              onClick={onOpenSettings}
              className="flex items-center gap-3 rounded-xl border border-border bg-card px-5 py-3 font-medium text-foreground hover:bg-muted transition-all hover:shadow-sm"
            >
              <Settings className="h-5 w-5" />
              <span className="hidden sm:inline">Settings</span>
            </button>

            {/* Create Alert Button */}
            <button
              onClick={onCreateAlert}
              className="flex items-center gap-3 rounded-xl bg-primary px-6 py-3 font-semibold text-primary-foreground shadow-lg transition-all hover:bg-primary/90 hover:shadow-xl"
            >
              <Plus className="h-5 w-5" />
              Create Alert
            </button>
          </div>
        </div>

        {/* Metric Cards */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {/* Total Alerts */}
          <div className="rounded-2xl border border-border bg-card/90 p-6 shadow-sm backdrop-blur-sm transition-all hover:shadow-md">
            <Bell className="mb-4 h-9 w-9 text-muted-foreground" />
            <div className="text-3xl font-bold">42</div>
            <p className="mt-1 text-sm font-medium text-muted-foreground">Total Alerts</p>
            <p className="mt-2 text-xs text-muted-foreground/70">28 active</p>
          </div>

          {/* Triggers (24h) */}
          <div className="rounded-2xl border border-border bg-card/90 p-6 shadow-sm backdrop-blur-sm transition-all hover:shadow-md">
            <AlertCircle className="mb-4 h-9 w-9 text-muted-foreground" />
            <div className="text-3xl font-bold">19</div>
            <p className="mt-1 text-sm font-medium text-muted-foreground">Triggers (24h)</p>
            <p className="mt-2 text-xs text-muted-foreground/70">112 this week</p>
          </div>

          {/* Success Rate */}
          <div className="rounded-2xl border border-border bg-card/90 p-6 shadow-sm backdrop-blur-sm transition-all hover:shadow-md">
            <Bell className="mb-4 h-9 w-9 text-muted-foreground" />
            <div className="text-3xl font-bold">93.8%</div>
            <p className="mt-1 text-sm font-medium text-muted-foreground">Success Rate</p>
            <p className="mt-2 text-xs text-muted-foreground/70">4.6m avg</p>
          </div>

          {/* Signal / Noise */}
          <div className="rounded-2xl border border-border bg-card/90 p-6 shadow-sm backdrop-blur-sm transition-all hover:shadow-md">
            <BellOff className="mb-4 h-9 w-9 text-muted-foreground" />
            <div className="text-3xl font-bold">87%</div>
            <p className="mt-1 text-sm font-medium text-muted-foreground">Signal / Noise</p>
            <p className="mt-2 text-xs text-muted-foreground/70">6 muted</p>
          </div>
        </div>
      </div>
    );
  }
}