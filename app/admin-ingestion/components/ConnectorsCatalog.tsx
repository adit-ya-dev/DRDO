// app/admin-ingestion/components/ConnectorsCatalog.tsx

"use client";

import { useState, useEffect } from 'react';
import { createClient } from '@/lib/supabase/client';

interface DataConnector {
  id: string;
  name: string;
  description: string | null;
  provider: string;
  type: 'patent' | 'research' | 'funding' | 'news' | 'custom';
  status: 'active' | 'paused' | 'error' | 'configuring';
  icon: string | null;
  total_documents: number;
  documents_today: number;
  last_sync: string | null;
  health_score: number;
  error_count: number;
}

interface ConnectorTemplate {
  id: string;
  name: string;
  description: string;
  provider: string;
  type: string;
  popular: boolean;
}

interface ConnectorsCatalogProps {
  onAddConnector: (templateId: string) => void;
}

function renderIcon(iconKey: string | null | undefined) {
  switch (iconKey) {
    case 'icon-patent':
      return (
        <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" aria-hidden>
          <rect x="3" y="4" width="14" height="16" rx="2" stroke="currentColor" strokeWidth="1.5" />
          <path d="M7 8h8M7 12h8M7 16h5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'icon-books':
      return (
        <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path d="M4 19.5V6.5a1 1 0 011-1h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M21 18.5V5.5a1 1 0 00-1-1H9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M7 4v16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'icon-lab':
      return (
        <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path d="M8 3v5a4 4 0 004 4 4 4 0 004-4V3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M3 21h18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M11 11v2a4 4 0 004 4h1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'icon-funding':
      return (
        <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path d="M12 8v8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M8 10v6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M16 6v10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M3 21h18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'icon-rss':
      return (
        <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path d="M4 11a9 9 0 019 9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M4 6a14 14 0 0114 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="6.5" cy="17.5" r="1.5" fill="currentColor" />
        </svg>
      );
    default:
      return (
        <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" aria-hidden>
          <rect x="3" y="4" width="18" height="16" rx="2" stroke="currentColor" strokeWidth="1.5" />
          <path d="M8 8h8M8 12h8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
  }
}

export default function ConnectorsCatalog({ onAddConnector }: ConnectorsCatalogProps) {
  const [connectors, setConnectors] = useState<DataConnector[]>([]);
  const [templates, setTemplates] = useState<ConnectorTemplate[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState<string>('all');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch connectors from API
  useEffect(() => {
    async function fetchConnectors() {
      try {
        setLoading(true);
        const params = new URLSearchParams();
        if (filterType !== 'all') {
          params.append('type', filterType);
        }
        
        const response = await fetch(`/api/admin-ingestion/connectors?${params}`);
        if (!response.ok) throw new Error('Failed to fetch connectors');
        
        const data = await response.json();
        setConnectors(data.connectors || []);
      } catch (err) {
        console.error('Error fetching connectors:', err);
        setError('Failed to load connectors');
      } finally {
        setLoading(false);
      }
    }

    fetchConnectors();
  }, [filterType]);

  // Fetch templates from API
  useEffect(() => {
    async function fetchTemplates() {
      try {
        const response = await fetch('/api/admin-ingestion/templates');
        if (!response.ok) throw new Error('Failed to fetch templates');
        
        const data = await response.json();
        setTemplates(data.templates || []);
      } catch (err) {
        console.error('Error fetching templates:', err);
      }
    }

    fetchTemplates();
  }, []);

  const filteredConnectors = connectors.filter(connector => {
    const matchesSearch = connector.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         connector.provider.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSearch;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-500/20 text-green-400 border-green-500/50';
      case 'paused': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/50';
      case 'error': return 'bg-red-500/20 text-red-400 border-red-500/50';
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/50';
    }
  };

  const getHealthColor = (score: number) => {
    if (score >= 90) return 'text-green-400';
    if (score >= 70) return 'text-yellow-400';
    return 'text-red-400';
  };

  const handleToggleStatus = async (connectorId: string, currentStatus: string) => {
    try {
      const newStatus = currentStatus === 'active' ? 'paused' : 'active';
      
      const response = await fetch(`/api/admin-ingestion/connectors/${connectorId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus })
      });

      if (!response.ok) throw new Error('Failed to update status');

      // Update local state
      setConnectors(connectors.map(c => 
        c.id === connectorId ? { ...c, status: newStatus as any } : c
      ));
    } catch (err) {
      console.error('Error toggling connector status:', err);
      alert('Failed to update connector status');
    }
  };

  const handleDeleteConnector = async (connectorId: string) => {
    if (!confirm('Are you sure you want to delete this connector?')) return;

    try {
      const response = await fetch(`/api/admin-ingestion/connectors/${connectorId}`, {
        method: 'DELETE'
      });

      if (!response.ok) throw new Error('Failed to delete connector');

      // Update local state
      setConnectors(connectors.filter(c => c.id !== connectorId));
    } catch (err) {
      console.error('Error deleting connector:', err);
      alert('Failed to delete connector');
    }
  };

  const handleSync = async (connectorId: string) => {
    try {
      const response = await fetch(`/api/admin-ingestion/connectors/${connectorId}/sync`, {
        method: 'POST'
      });

      if (!response.ok) throw new Error('Failed to trigger sync');

      const data = await response.json();
      alert(data.message || 'Sync started successfully');
    } catch (err) {
      console.error('Error triggering sync:', err);
      alert('Failed to trigger sync');
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center p-12">
        <div className="text-muted-foreground">Loading connectors...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-500/10 border border-red-500/50 rounded-lg p-4 text-red-400">
        {error}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Active Connectors */}
      <div className="bg-card rounded-xl border border-border p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-white">Active Connectors</h2>
          <div className="flex items-center gap-4">
            <input
              type="text"
              placeholder="Search connectors..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="px-4 py-2 bg-background border border-border rounded-lg text-white placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="px-4 py-2 bg-background border border-border rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">All Types</option>
              <option value="patent">Patents</option>
              <option value="research">Research</option>
              <option value="funding">Funding</option>
              <option value="news">News</option>
            </select>
          </div>
        </div>

        <div className="grid gap-4">
          {filteredConnectors.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              No connectors found
            </div>
          ) : (
            filteredConnectors.map((connector) => (
              <div
                key={connector.id}
                className="bg-background border border-border rounded-lg p-4 hover:border-blue-500/50 transition-colors"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-md bg-muted/10 flex items-center justify-center text-white">
                      {renderIcon(connector.icon)}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-3">
                        <h3 className="text-lg font-semibold text-white">{connector.name}</h3>
                        <span className={`px-2 py-1 text-xs font-medium rounded-full border ${getStatusColor(connector.status)}`}>
                          {connector.status}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground mt-1">{connector.description}</p>
                      
                      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-4">
                        <div>
                          <p className="text-xs text-muted-foreground">Total Documents</p>
                          <p className="text-sm font-medium text-white">
                            {connector.total_documents.toLocaleString()}
                          </p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">Today</p>
                          <p className="text-sm font-medium text-white">
                            +{connector.documents_today.toLocaleString()}
                          </p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">Last Sync</p>
                          <p className="text-sm font-medium text-white">
                            {connector.last_sync ? new Date(connector.last_sync).toLocaleTimeString() : 'Never'}
                          </p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">Health Score</p>
                          <p className={`text-sm font-medium ${getHealthColor(connector.health_score)}`}>
                            {connector.health_score}%
                          </p>
                        </div>
                      </div>

                      {connector.error_count > 0 && (
                        <div className="mt-3 p-2 bg-red-500/10 border border-red-500/30 rounded-lg flex items-center gap-2">
                          <svg className="w-4 h-4 text-red-400" viewBox="0 0 24 24" fill="none" aria-hidden>
                            <path d="M12 9v4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                            <path d="M12 17h.01" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                            <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h17.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
                          </svg>
                          <p className="text-xs text-red-400">
                            {connector.error_count} errors in last run
                          </p>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button 
                      onClick={() => handleSync(connector.id)}
                      className="p-2 text-blue-400 hover:text-blue-300 transition-colors" 
                      title="Sync Now"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                      </svg>
                    </button>
                    <button className="p-2 text-muted-foreground hover:text-white transition-colors" aria-label="Settings">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </button>
                    <button 
                      onClick={() => handleToggleStatus(connector.id, connector.status)}
                      className={`p-2 ${connector.status === 'active' ? 'text-yellow-400' : 'text-green-400'} hover:opacity-80 transition-opacity`} 
                      aria-label="Toggle"
                    >
                      {connector.status === 'active' ? (
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                          <rect x="7" y="7" width="10" height="10" />
                        </svg>
                      ) : (
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M8 5v14l11-7z" />
                        </svg>
                      )}
                    </button>
                    <button 
                      onClick={() => handleDeleteConnector(connector.id)}
                      className="p-2 text-red-400 hover:text-red-300 transition-colors" 
                      aria-label="Delete"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Available Templates */}
      <div className="bg-card rounded-xl border border-border p-6">
        <h2 className="text-xl font-semibold text-white mb-4">Available Connector Templates</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {templates.map((template) => (
            <div
              key={template.id}
              className="bg-background border border-border rounded-lg p-4 hover:border-blue-500/50 transition-colors cursor-pointer"
              onClick={() => onAddConnector(template.id)}
            >
              <div className="flex items-start justify-between mb-2">
                <h3 className="font-medium text-white">{template.name}</h3>
                {template.popular && (
                  <span className="px-2 py-1 text-xs bg-blue-500/20 text-blue-400 rounded-full">
                    Popular
                  </span>
                )}
              </div>
              <p className="text-sm text-muted-foreground mb-3">{template.description}</p>
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground">{template.type}</span>
                <button className="text-blue-400 hover:text-blue-300 text-sm">
                  Add →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}