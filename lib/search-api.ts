/**
 * Search API Client - Simplified Supabase Integration
 * Works with basic Supabase setup - no vector embeddings required initially
 */

import { createClient } from '@supabase/supabase-js';
import type { SearchResult, SearchFilters } from '@/types/search';
// FIX: getMockSearchResponse is now correctly exported and imported.
import { getMockSearchResults, getMockSearchResponse } from './search-mock-data';

// =============================================================================
// CONFIGURATION
// =============================================================================

const USE_MOCK_DATA = process.env.NEXT_PUBLIC_USE_MOCK_SEARCH === 'true';
const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

// Initialize Supabase client
let supabase: ReturnType<typeof createClient> | null = null;

if (SUPABASE_URL && SUPABASE_ANON_KEY && !USE_MOCK_DATA) {
  supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
}

// =============================================================================
// TYPES
// =============================================================================

export interface SearchOptions {
  query: string;
  mode: 'semantic' | 'keyword';
  filters?: Partial<SearchFilters>;
  sortBy?: 'relevance' | 'date' | 'trl' | 'citations';
  page?: number;
  limit?: number;
}

interface SearchResponse {
  results: SearchResult[];
  total: number;
  page: number;
  hasMore: boolean;
}

// =============================================================================
// MAIN SEARCH FUNCTION
// =============================================================================

/**
 * Main search function - works with or without Supabase
 */
export async function searchTechnologies(
  options: SearchOptions
): Promise<SearchResponse> {
  const {
    query,
    mode = 'semantic',
    filters = {},
    sortBy = 'relevance',
    page = 1,
    limit = 20,
  } = options;

  // If mock mode enabled, use mock data
  if (USE_MOCK_DATA) {
    console.log('[Mock Mode] Using mock search data');
    await new Promise((resolve) => setTimeout(resolve, 300));
    return getMockSearchResponse(query, filters, sortBy, page, limit);
  }

  // If Supabase not configured, use mock data
  if (!supabase) {
    console.log('[Fallback] Supabase not configured, using mock data');
    return getMockSearchResponse(query, filters, sortBy, page, limit);
  }

  // Try Supabase search
  try {
    return await searchSupabase(query, mode, filters, sortBy, page, limit);
  } catch (error) {
    console.warn('Supabase search failed, using mock data:', error);
    return getMockSearchResponse(query, filters, sortBy, page, limit);
  }
}

// =============================================================================
// SUPABASE SEARCH
// =============================================================================

async function searchSupabase(
  query: string,
  mode: 'semantic' | 'keyword',
  filters: Partial<SearchFilters>,
  sortBy: string,
  page: number,
  limit: number
): Promise<SearchResponse> {
  if (!supabase) throw new Error('Supabase not configured');

  // Build base query
  let supabaseQuery = supabase
    .from('technologies') // Changed from 'search_results' to more generic 'technologies'
    .select('*', { count: 'exact' });

  // Apply text search
  if (query && query.trim()) {
    if (mode === 'semantic') {
      // For semantic search without embeddings, we'll use intelligent text matching
      // Search across multiple fields
      supabaseQuery = supabaseQuery.or(
        `title.ilike.%${query}%,` +
        `description.ilike.%${query}%,` +
        `tags.cs.{${query}},` +
        `organization.ilike.%${query}%`
      );
    } else {
      // Keyword search - exact match in title or description
      supabaseQuery = supabaseQuery.or(
        `title.ilike.%${query}%,description.ilike.%${query}%`
      );
    }
  }

  // Apply filters
  if (filters.country && filters.country.length > 0) {
    supabaseQuery = supabaseQuery.in('country', filters.country);
  }

  if (filters.sourceType && filters.sourceType.length > 0) {
    supabaseQuery = supabaseQuery.in('type', filters.sourceType);
  }

  if (filters.trl && filters.trl.length > 0) {
    const trlRanges = filters.trl.flatMap((range) => {
      if (range.includes('1-3')) return [1, 2, 3];
      if (range.includes('4-6')) return [4, 5, 6];
      if (range.includes('7-9')) return [7, 8, 9];
      return [];
    });
    
    if (trlRanges.length > 0) {
      supabaseQuery = supabaseQuery.in('trl', trlRanges);
    }
  }

  // Apply sorting
  switch (sortBy) {
    case 'date':
      supabaseQuery = supabaseQuery.order('date', { ascending: false });
      break;
    case 'trl':
      supabaseQuery = supabaseQuery.order('trl', { ascending: false });
      break;
    case 'citations':
      supabaseQuery = supabaseQuery.order('citations', { ascending: false });
      break;
    default: // relevance
      supabaseQuery = supabaseQuery.order('created_at', { ascending: false });
  }

  // Pagination
  const offset = (page - 1) * limit;
  supabaseQuery = supabaseQuery.range(offset, offset + limit - 1);

  // Execute query
  const { data, error, count } = await supabaseQuery;

  if (error) throw error;

  const results = (data || []).map(mapSupabaseToSearchResult);
  const total = count || 0;

  return {
    results,
    total,
    page,
    hasMore: total > page * limit,
  };
}

// =============================================================================
// MOCK SEARCH RESPONSE (NOW ENTIRELY HANDLED BY IMPORT)
// =============================================================================

// Removed local definitions for getMockSearchResponse, filterMockResults, and sortMockResults.

// =============================================================================
// DATA MAPPING
// =============================================================================

function mapSupabaseToSearchResult(row: any): SearchResult {
  return {
    id: row.id,
    title: row.title || row.name,
    snippet: row.snippet || row.description?.substring(0, 200) || '',
    abstract: row.abstract || row.description || '',
    type: row.type || 'Patent',
    date: row.date || row.created_at,
    country: row.country || 'Unknown',
    organization: row.organization || row.company || '',
    trl: row.trl || null,
    citations: row.citations || 0,
    relevanceScore: row.relevance_score || 0.5,
    sourceUrl: row.source_url || row.url || '',
    tags: row.tags || [],
    entities: row.entities || [],
    matchedChunks: row.matched_chunks || [],
    fundingAmount: row.funding_amount || row.funding || null,
  };
}

// =============================================================================
// RECENT SEARCHES
// =============================================================================

export async function getRecentSearches(userId?: string): Promise<string[]> {
  if (USE_MOCK_DATA || !supabase || !userId) {
    return [
      'Quantum computing breakthroughs',
      'CRISPR gene editing patents',
      'Solid-state battery technology',
    ];
  }

  try {
    const { data, error } = await supabase
      .from('search_history')
      .select('query')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
      .limit(5);

    if (error) throw error;

    return (data || []).map((row) => row.query);
  } catch (error) {
    console.warn('Failed to load recent searches:', error);
    return [
      'Quantum computing breakthroughs',
      'CRISPR gene editing patents',
      'Solid-state battery technology',
    ];
  }
}

// =============================================================================
// SAVE SEARCH HISTORY
// =============================================================================

export async function saveSearchHistory(
  userId: string,
  query: string,
  filters: Partial<SearchFilters>
): Promise<void> {
  if (USE_MOCK_DATA || !supabase) {
    return;
  }

  try {
    await supabase.from('search_history').insert({
      user_id: userId,
      query,
      filters: JSON.stringify(filters),
      created_at: new Date().toISOString(),
    });
  } catch (error) {
    console.warn('Failed to save search history:', error);
  }
}

// =============================================================================
// SEARCH ALERTS
// =============================================================================

export async function saveSearchAlert(
  userId: string,
  name: string,
  query: string,
  filters: Partial<SearchFilters>,
  frequency: 'daily' | 'weekly' | 'monthly'
): Promise<{ success: boolean; alertId?: string }> {
  if (USE_MOCK_DATA || !supabase) {
    return {
      success: true,
      alertId: `mock-alert-${Date.now()}`,
    };
  }

  try {
    const { data, error } = await supabase
      .from('search_alerts')
      .insert({
        user_id: userId,
        name,
        query,
        filters: JSON.stringify(filters),
        frequency,
        enabled: true,
        created_at: new Date().toISOString(),
      })
      .select()
      .single();

    if (error) throw error;

    return {
      success: true,
      alertId: data.id,
    };
  } catch (error) {
    console.error('Failed to save search alert:', error);
    return {
      success: false,
    };
  }
}

// =============================================================================
// EXPORT
// =============================================================================

export async function exportSearchResults(
  results: SearchResult[],
  format: 'csv' | 'json' | 'xlsx'
): Promise<Blob> {
  if (format === 'json') {
    const json = JSON.stringify(results, null, 2);
    return new Blob([json], { type: 'application/json' });
  }

  if (format === 'csv') {
    const headers = [
      'Title',
      'Type',
      'Organization',
      'Country',
      'Date',
      'TRL',
      'Citations',
      'Relevance',
    ];
    
    const rows = results.map((r) => [
      r.title,
      r.type,
      r.organization || '',
      r.country,
      r.date,
      r.trl || '',
      r.citations,
      Math.round(r.relevanceScore * 100) + '%',
    ]);

    const csv = [
      headers.join(','),
      ...rows.map((row) =>
        row.map((cell) => `"${cell}"`).join(',')
      ),
    ].join('\n');

    return new Blob([csv], { type: 'text/csv' });
  }

  throw new Error('Unsupported export format');
}

// =============================================================================
// HEALTH CHECK
// =============================================================================

export async function healthCheck(): Promise<boolean> {
  if (USE_MOCK_DATA || !supabase) {
    return true;
  }

  try {
    const { error } = await supabase.from('technologies').select('id').limit(1);
    return !error;
  } catch {
    return false;
  }
}