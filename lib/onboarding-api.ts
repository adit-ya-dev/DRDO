/**
 * Onboarding API Client with Mock Data Fallback
 * Robust to different shapes of onboarding-mock-data exports:
 * - Supports getMockX() functions OR mockX variables (or both).
 */

import * as mockData from "./onboarding-mock-data";

import type {
  Domain,
  ConnectorPreset,
  WatchlistItem,
  OnboardingStep,
  TourStep,
  TeamConfiguration,
  Checklist,
} from "@/types/onboarding";

// =============================================================================
// CONFIGURATION
// =============================================================================

const USE_MOCK_DATA = process.env.NEXT_PUBLIC_USE_MOCK_ONBOARDING === "true";
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

// =============================================================================
// HELPERS TO RESOLVE MOCK EXPORTS (SAFE)
// =============================================================================

function callIfFunction<T>(maybeFnOrValue: any): T | undefined {
  if (typeof maybeFnOrValue === "function") return maybeFnOrValue();
  return maybeFnOrValue;
}

function resolveMockArray<T = any>(name: string): T[] {
  // try getMock{Name}(), then mock{Name}, then lowercase name e.g. domains
  const getterName = `getMock${name}`;
  const varName = `mock${name}`;
  const altName = name.toLowerCase();

  const maybeGetter = (mockData as any)[getterName];
  const maybeVar = (mockData as any)[varName];
  const maybeAlt = (mockData as any)[altName];

  const result = callIfFunction(maybeGetter) ?? callIfFunction(maybeVar) ?? callIfFunction(maybeAlt);

  return Array.isArray(result) ? result : [];
}

function resolveMockValue<T = any>(name: string): T | undefined {
  const getterName = `getMock${name}`;
  const varName = `mock${name}`;
  const altName = name.toLowerCase();

  const maybeGetter = (mockData as any)[getterName];
  const maybeVar = (mockData as any)[varName];
  const maybeAlt = (mockData as any)[altName];

  return callIfFunction(maybeGetter) ?? callIfFunction(maybeVar) ?? callIfFunction(maybeAlt);
}

// Small helpers for specific mocks
const getMockDomains = () => resolveMockArray<Domain>("Domains");
const getMockConnectors = () => resolveMockArray<ConnectorPreset>("Connectors");
const getMockWatchlistSuggestions = () => resolveMockArray<WatchlistItem>("WatchlistSuggestions");
const getMockOnboardingSteps = () => resolveMockArray<OnboardingStep>("OnboardingSteps");
const getMockTourSteps = () => resolveMockArray<TourStep>("TourSteps");
const getMockTeamConfigurations = () => resolveMockArray<TeamConfiguration>("TeamConfigurations");
const getMockChecklist = () => resolveMockValue<Checklist[]>("Checklist") ?? [];

// =============================================================================
// HELPER: API FETCH WITH MOCK FALLBACK
// =============================================================================

async function apiFetch<T>(
  endpoint: string,
  options?: RequestInit,
  mockFallback?: () => T
): Promise<T> {
  if (USE_MOCK_DATA && mockFallback) {
    console.log(`[Mock Mode] Using mock data for ${endpoint}`);
    // simulate small network latency for dev UX
    await new Promise((resolve) => setTimeout(resolve, 200));
    return mockFallback();
  }

  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...options?.headers,
      },
    });

    if (!response.ok) {
      throw new Error(`API Error: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error(`API request failed for ${endpoint}:`, error);

    if (mockFallback) {
      console.log(`[Fallback] Using mock data for ${endpoint}`);
      return mockFallback();
    }

    throw error;
  }
}

// =============================================================================
// DOMAINS API
// =============================================================================

export async function fetchDomains() {
  return apiFetch(
    "/api/onboarding/domains",
    { method: "GET" },
    () => ({
      domains: getMockDomains(),
      total: getMockDomains().length,
    })
  );
}

export async function updateDomainSelection(domainId: string, selected: boolean) {
  return apiFetch(
    `/api/onboarding/domains/${domainId}`,
    {
      method: "PATCH",
      body: JSON.stringify({ selected }),
    },
    () => ({
      success: true,
      domain: { id: domainId, selected },
    })
  );
}

// =============================================================================
// CONNECTORS API
// =============================================================================

export async function fetchConnectors() {
  return apiFetch(
    "/api/onboarding/connectors",
    { method: "GET" },
    () => ({
      connectors: getMockConnectors(),
      total: getMockConnectors().length,
    })
  );
}

export async function updateConnectorStatus(connectorId: string, enabled: boolean) {
  return apiFetch(
    `/api/onboarding/connectors/${connectorId}`,
    {
      method: "PATCH",
      body: JSON.stringify({ enabled }),
    },
    () => ({
      success: true,
      connector: { id: connectorId, enabled },
    })
  );
}

export async function validateConnectorAuth(connectorId: string, apiKey: string) {
  return apiFetch(
    `/api/onboarding/connectors/${connectorId}/validate`,
    {
      method: "POST",
      body: JSON.stringify({ apiKey }),
    },
    () => ({
      valid: true,
      message: "API key validated successfully",
    })
  );
}

// =============================================================================
// WATCHLIST API
// =============================================================================

export async function fetchWatchlistSuggestions() {
  return apiFetch(
    "/api/onboarding/watchlist/suggestions",
    { method: "GET" },
    () => ({
      suggestions: getMockWatchlistSuggestions(),
      total: getMockWatchlistSuggestions().length,
    })
  );
}

export async function fetchUserWatchlist() {
  return apiFetch(
    "/api/onboarding/watchlist",
    { method: "GET" },
    () => ({
      items: [],
      total: 0,
    })
  );
}

export async function addToWatchlist(item: Omit<WatchlistItem, "id" | "addedAt" | "lastActivity" | "activityCount">) {
  return apiFetch(
    "/api/onboarding/watchlist",
    {
      method: "POST",
      body: JSON.stringify(item),
    },
    () => ({
      item: {
        id: `watch-${Date.now()}`,
        ...item,
        addedAt: new Date().toISOString(),
        lastActivity: new Date().toISOString(),
        activityCount: 0,
      },
    })
  );
}

export async function removeFromWatchlist(itemId: string) {
  return apiFetch(
    `/api/onboarding/watchlist/${itemId}`,
    { method: "DELETE" },
    () => ({
      success: true,
      itemId,
    })
  );
}

// =============================================================================
// ONBOARDING PROGRESS API
// =============================================================================

export async function fetchOnboardingSteps() {
  return apiFetch(
    "/api/onboarding/steps",
    { method: "GET" },
    () => ({
      steps: getMockOnboardingSteps(),
      total: getMockOnboardingSteps().length,
    })
  );
}

export async function updateStepCompletion(stepId: string, completed: boolean) {
  return apiFetch(
    `/api/onboarding/steps/${stepId}`,
    {
      method: "PATCH",
      body: JSON.stringify({ completed }),
    },
    () => ({
      success: true,
      step: { id: stepId, completed },
    })
  );
}

// =============================================================================
// TOUR API
// =============================================================================

export async function fetchTourSteps() {
  return apiFetch(
    "/api/onboarding/tour",
    { method: "GET" },
    () => ({
      steps: getMockTourSteps(),
      total: getMockTourSteps().length,
    })
  );
}

export async function completeTour() {
  return apiFetch(
    "/api/onboarding/tour/complete",
    { method: "POST" },
    () => ({
      success: true,
      completedAt: new Date().toISOString(),
    })
  );
}

// =============================================================================
// TEAM CONFIGURATION API
// =============================================================================

export async function fetchTeamConfigurations() {
  return apiFetch(
    "/api/onboarding/team/configurations",
    { method: "GET" },
    () => ({
      configurations: getMockTeamConfigurations(),
      total: getMockTeamConfigurations().length,
    })
  );
}

export async function inviteTeamMember(email: string, role: "admin" | "editor" | "viewer") {
  return apiFetch(
    "/api/onboarding/team/invite",
    {
      method: "POST",
      body: JSON.stringify({ email, role }),
    },
    () => ({
      success: true,
      invitation: {
        id: `invite-${Date.now()}`,
        email,
        role,
        status: "pending",
        sentAt: new Date().toISOString(),
      },
    })
  );
}

// =============================================================================
// CHECKLIST API
// =============================================================================

export async function fetchChecklist() {
  return apiFetch(
    "/api/onboarding/checklist",
    { method: "GET" },
    () => ({
      checklist: getMockChecklist(),
    })
  );
}

export async function updateChecklistItem(itemId: string, completed: boolean) {
  return apiFetch(
    `/api/onboarding/checklist/${itemId}`,
    {
      method: "PATCH",
      body: JSON.stringify({ completed }),
    },
    () => ({
      success: true,
      item: { id: itemId, completed },
    })
  );
}

// =============================================================================
// ALERT CONFIGURATION API
// =============================================================================

export async function saveAlertConfiguration(config: {
  alertTypes: Record<string, boolean>;
  frequency: string;
  channels: Record<string, boolean>;
  slackWebhookUrl?: string;
}) {
  return apiFetch(
    "/api/onboarding/alerts",
    {
      method: "POST",
      body: JSON.stringify(config),
    },
    () => ({
      success: true,
      config,
    })
  );
}

// =============================================================================
// HEALTH CHECK
// =============================================================================

export async function healthCheck() {
  try {
    const response = await fetch(`${API_BASE_URL}/api/health`, {
      method: "GET",
      signal: AbortSignal.timeout ? AbortSignal.timeout(3000) : undefined,
    });
    return response.ok;
  } catch {
    return false;
  }
}
