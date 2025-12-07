// app/alerts/components/RecentActivity.tsx
'use client';

import { useState, useEffect } from 'react';
import { Clock, AlertCircle, ExternalLink } from 'lucide-react';

interface TriggeredEvent {
  id: string;
  alert_id: string;
  alert_name: string;
  severity: 'critical' | 'high' | 'medium' | 'low';
  triggered_at: string;
  matched_documents: Array<{
    id: string;
    title: string;
    excerpt: string;
    source: string;
    url: string | null;
    match_score: number;
  }>;
  delivery_status: Array<{
    channel: string;
    status: string;
    timestamp: string;
  }>;
}

interface RecentActivityProps {
  limit?: number;
}

export default function RecentActivity({ limit = 10 }: RecentActivityProps) {
  const [events, setEvents] = useState<TriggeredEvent[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchRecentEvents() {
      try {
        const response = await fetch(`/api/alerts/events?limit=${limit}`);
        if (response.ok) {
          const data = await response.json();
          setEvents(data.events || []);
        }
      } catch (err) {
        console.error('Error fetching recent events:', err);
      } finally {
        setLoading(false);
      }
    }

    fetchRecentEvents();

    // Refresh every 30 seconds
    const interval = setInterval(fetchRecentEvents, 30000);
    return () => clearInterval(interval);
  }, [limit]);

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'border-red-500/20 bg-red-500/5 text-red-400';
      case 'high': return 'border-orange-500/20 bg-orange-500/5 text-orange-400';
      case 'medium': return 'border-yellow-500/20 bg-yellow-500/5 text-yellow-400';
      case 'low': return 'border-blue-500/20 bg-blue-500/5 text-blue-400';
      default: return 'border-border bg-card';
    }
  };

  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMins / 60);
    const diffDays = Math.floor(diffHours / 24);

    if (diffDays > 0) return `${diffDays}d ago`;
    if (diffHours > 0) return `${diffHours}h ago`;
    if (diffMins > 0) return `${diffMins}m ago`;
    return 'Just now';
  };

  if (loading) {
    return (
      <div className="space-y-4">
        <div>
          <h3 className="text-lg font-semibold">Recent Activity</h3>
          <p className="text-sm text-muted-foreground">
            Latest alert triggers
          </p>
        </div>
        <div className="space-y-2">
          {[1, 2, 3].map((i) => (
            <div key={i} className="p-3 rounded-lg border border-border animate-pulse">
              <div className="h-4 bg-muted rounded w-3/4 mb-2"></div>
              <div className="h-3 bg-muted rounded w-1/2"></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-lg font-semibold">Recent Activity</h3>
        <p className="text-sm text-muted-foreground">
          Latest alert triggers
        </p>
      </div>

      {events.length === 0 ? (
        <div className="rounded-lg border border-dashed border-border p-8 text-center">
          <Clock className="h-10 w-10 mx-auto text-muted-foreground mb-3 opacity-50" />
          <p className="text-sm text-muted-foreground">No recent activity</p>
        </div>
      ) : (
        <div className="space-y-2">
          {events.map((event) => (
            <div
              key={event.id}
              className={`p-3 rounded-lg border ${getSeverityColor(event.severity)} hover:opacity-80 transition-opacity`}
            >
              <div className="flex items-start justify-between gap-2 mb-2">
                <div className="flex items-center gap-2 flex-1 min-w-0">
                  <AlertCircle className="h-4 w-4 flex-shrink-0" />
                  <p className="font-medium text-sm truncate">{event.alert_name}</p>
                </div>
                <span className="text-xs opacity-70 whitespace-nowrap">
                  {formatTime(event.triggered_at)}
                </span>
              </div>

              <p className="text-xs opacity-90 mb-2">
                {event.matched_documents.length} document{event.matched_documents.length !== 1 ? 's' : ''} matched
              </p>

              {event.matched_documents.length > 0 && (
                <div className="mt-2 pt-2 border-t border-current/10">
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-xs line-clamp-1 flex-1">
                      {event.matched_documents[0].title}
                    </p>
                    {event.matched_documents[0].url && (
                      <a
                        href={event.matched_documents[0].url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs hover:underline flex items-center gap-1 flex-shrink-0"
                        onClick={(e) => e.stopPropagation()}
                      >
                        View <ExternalLink className="h-2.5 w-2.5" />
                      </a>
                    )}
                  </div>
                </div>
              )}

              <div className="flex items-center gap-1 mt-2">
                {event.delivery_status.map((status) => (
                  <span
                    key={status.channel}
                    className={`px-1.5 py-0.5 rounded text-[10px] font-medium uppercase ${
                      status.status === 'delivered'
                        ? 'bg-green-500/20 text-green-400'
                        : status.status === 'failed'
                        ? 'bg-red-500/20 text-red-400'
                        : 'bg-yellow-500/20 text-yellow-400'
                    }`}
                  >
                    {status.channel}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}