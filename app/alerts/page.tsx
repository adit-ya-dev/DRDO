// app/alerts/page.tsx
'use client';

import { useState, useEffect } from 'react';
import AlertsHeader from './components/Alertsheader';
import AlertsList from './components/Alertslist';
import CreateAlertWizard from './components/Createalertwizard';
import AlertHistory from './components/Alerthistory';
import WatchedTechnologies from './components/Watchedtechnologies';
import NotificationPreferences from './components/Notificationpreferences';
import RecentActivity from './components/Recentactivity';

interface Alert {
  id: string;
  name: string;
  description: string;
  severity: 'critical' | 'high' | 'medium' | 'low';
  state: 'active' | 'muted' | 'archived';
  trigger_type: string;
  conditions: any[];
  frequency: string;
  delivery_channels: any[];
  created_at: string;
  updated_at: string;
  trigger_count: number;
  last_triggered: string | null;
  estimated_noise: number;
}

interface WatchedTechnology {
  id: string;
  name: string;
  domain: string;
  alerts_enabled: boolean;
  update_count: number;
  last_update: string;
}

interface NotificationPreference {
  enable_in_app: boolean;
  enable_email: boolean;
  enable_slack: boolean;
  severity_filters: {
    critical: boolean;
    high: boolean;
    medium: boolean;
    low: boolean;
  };
  quiet_hours: {
    enabled: boolean;
    start: string;
    end: string;
    timezone: string;
  };
  digest_mode: {
    enabled: boolean;
    frequency: 'daily' | 'weekly';
    time: string;
  };
}

export default function AlertsPage() {
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [watchedTechs, setWatchedTechs] = useState<WatchedTechnology[]>([]);
  const [preferences, setPreferences] = useState<NotificationPreference | null>(null);
  const [loading, setLoading] = useState(true);

  // Modal states
  const [showCreateWizard, setShowCreateWizard] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [historyAlertId, setHistoryAlertId] = useState<string | null>(null);
  const [editingAlert, setEditingAlert] = useState<Alert | undefined>(undefined);

  // Fetch alerts
  useEffect(() => {
    async function fetchAlerts() {
      try {
        const response = await fetch('/api/alerts');
        if (response.ok) {
          const data = await response.json();
          setAlerts(data.alerts || []);
        }
      } catch (err) {
        console.error('Error fetching alerts:', err);
      }
    }

    fetchAlerts();
  }, []);

  // Fetch watched technologies
  useEffect(() => {
    async function fetchWatchedTechs() {
      try {
        const response = await fetch('/api/alerts/watched-technologies');
        if (response.ok) {
          const data = await response.json();
          setWatchedTechs(data.technologies || []);
        }
      } catch (err) {
        console.error('Error fetching watched technologies:', err);
      } finally {
        setLoading(false);
      }
    }

    fetchWatchedTechs();
  }, []);

  // Fetch preferences
  useEffect(() => {
    async function fetchPreferences() {
      try {
        const response = await fetch('/api/alerts/preferences');
        if (response.ok) {
          const data = await response.json();
          setPreferences(data.preferences);
        }
      } catch (err) {
        console.error('Error fetching preferences:', err);
      }
    }

    fetchPreferences();
  }, []);

  // Handlers
  const handleCreateAlert = () => {
    setEditingAlert(undefined);
    setShowCreateWizard(true);
  };

  const handleEditAlert = (alert: Alert) => {
    setEditingAlert(alert);
    setShowCreateWizard(true);
  };

  const handleSaveAlert = async (alertData: Partial<Alert>) => {
    try {
      if (editingAlert) {
        // Update existing alert
        const response = await fetch(`/api/alerts/${editingAlert.id}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(alertData)
        });

        if (!response.ok) throw new Error('Failed to update alert');

        const updatedAlert = await response.json();
        setAlerts(alerts.map(a => a.id === editingAlert.id ? updatedAlert.alert : a));
      } else {
        // Create new alert
        const response = await fetch('/api/alerts', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(alertData)
        });

        if (!response.ok) throw new Error('Failed to create alert');

        const newAlert = await response.json();
        setAlerts([newAlert.alert, ...alerts]);
      }

      setShowCreateWizard(false);
      setEditingAlert(undefined);
    } catch (err) {
      console.error('Error saving alert:', err);
      alert('Failed to save alert');
    }
  };

  const handleDeleteAlert = async (alertId: string) => {
    if (!confirm('Are you sure you want to delete this alert?')) return;

    try {
      const response = await fetch(`/api/alerts/${alertId}`, {
        method: 'DELETE'
      });

      if (!response.ok) throw new Error('Failed to delete alert');

      setAlerts(alerts.filter(a => a.id !== alertId));
    } catch (err) {
      console.error('Error deleting alert:', err);
      alert('Failed to delete alert');
    }
  };

  const handleToggleAlertState = async (alertId: string, newState: 'active' | 'muted') => {
    try {
      const response = await fetch(`/api/alerts/${alertId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ state: newState })
      });

      if (!response.ok) throw new Error('Failed to update alert state');

      const updatedAlert = await response.json();
      setAlerts(alerts.map(a => a.id === alertId ? updatedAlert.alert : a));
    } catch (err) {
      console.error('Error toggling alert state:', err);
      alert('Failed to update alert state');
    }
  };

  const handleViewHistory = (alertId: string) => {
    setHistoryAlertId(alertId);
  };

  const handleToggleWatchAlerts = async (techId: string) => {
    try {
      const tech = watchedTechs.find(t => t.id === techId);
      if (!tech) return;

      const response = await fetch(`/api/alerts/watched-technologies/${techId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ alerts_enabled: !tech.alerts_enabled })
      });

      if (!response.ok) throw new Error('Failed to toggle alerts');

      setWatchedTechs(watchedTechs.map(t => 
        t.id === techId ? { ...t, alerts_enabled: !t.alerts_enabled } : t
      ));
    } catch (err) {
      console.error('Error toggling watch alerts:', err);
      alert('Failed to toggle alerts');
    }
  };

  const handleRemoveWatchedTech = async (techId: string) => {
    if (!confirm('Remove this technology from your watchlist?')) return;

    try {
      const response = await fetch(`/api/alerts/watched-technologies/${techId}`, {
        method: 'DELETE'
      });

      if (!response.ok) throw new Error('Failed to remove technology');

      setWatchedTechs(watchedTechs.filter(t => t.id !== techId));
    } catch (err) {
      console.error('Error removing watched tech:', err);
      alert('Failed to remove technology');
    }
  };

  const handleAddWatchedTech = () => {
    alert('Add technology feature would integrate with Tech Explorer');
  };

  const handleUpdatePreferences = async (newPreferences: NotificationPreference) => {
    try {
      const response = await fetch('/api/alerts/preferences', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newPreferences)
      });

      if (!response.ok) throw new Error('Failed to update preferences');

      setPreferences(newPreferences);
      setShowSettings(false);
    } catch (err) {
      console.error('Error updating preferences:', err);
      alert('Failed to update preferences');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-muted-foreground">Loading alerts...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 space-y-8">
        {/* Header with Metrics */}
        <AlertsHeader
          onCreateAlert={handleCreateAlert}
          onOpenSettings={() => setShowSettings(true)}
        />

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Alerts List */}
          <div className="lg:col-span-2 space-y-6">
            <AlertsList
              alerts={alerts}
              onEditAlert={handleEditAlert}
              onDeleteAlert={handleDeleteAlert}
              onToggleState={handleToggleAlertState}
              onViewHistory={handleViewHistory}
            />
          </div>

          {/* Right Column - Recent Activity */}
          <div className="space-y-6">
            <RecentActivity limit={8} />
          </div>
        </div>

        {/* Watched Technologies Section */}
        <WatchedTechnologies
          technologies={watchedTechs}
          onToggleAlerts={handleToggleWatchAlerts}
          onRemove={handleRemoveWatchedTech}
          onAddNew={handleAddWatchedTech}
        />
      </div>

      {/* Modals */}
      {showCreateWizard && (
        <CreateAlertWizard
          onClose={() => {
            setShowCreateWizard(false);
            setEditingAlert(undefined);
          }}
          onSave={handleSaveAlert}
          editingAlert={editingAlert}
        />
      )}

      {showSettings && preferences && (
        <NotificationPreferences
          preferences={preferences}
          onUpdate={handleUpdatePreferences}
          onClose={() => setShowSettings(false)}
        />
      )}

      {historyAlertId && (
        <AlertHistory
          alertId={historyAlertId}
          alertName={
            alerts.find((a) => a.id === historyAlertId)?.name || 'Alert History'
          }
          onClose={() => setHistoryAlertId(null)}
        />
      )}
    </div>
  );
}