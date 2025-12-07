/**
 * Forecasting API Client with Mock Data Fallback
 * Automatically falls back to mock data when API is unavailable
 */

import {
  getMockModelsList,
  getMockModelDetail,
  getMockScenarioPresets,
  getMockJobStatus,
  getMockJobResult,
  getMockTechnologies,
} from "./forecasting-mock-data";

import type {
  ModelCatalogItem,
  ModelDetail,
  ScenarioPreset,
  ForecastJob,
  ForecastResult,
} from "@/types/forecasting";

// =============================================================================
// CONFIGURATION
// =============================================================================

const USE_MOCK_DATA = process.env.NEXT_PUBLIC_USE_MOCK_FORECASTING === "true";
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

// =============================================================================
// HELPER: API FETCH WITH MOCK FALLBACK
// =============================================================================

async function apiFetch<T>(
  endpoint: string,
  options?: RequestInit,
  mockFallback?: () => T
): Promise<T> {
  // If mock mode is enabled, return mock data immediately
  if (USE_MOCK_DATA && mockFallback) {
    console.log(`[Mock Mode] Using mock data for ${endpoint}`);
    await new Promise((resolve) => setTimeout(resolve, 500)); // Simulate network delay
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

    // Fall back to mock data if available
    if (mockFallback) {
      console.log(`[Fallback] Using mock data for ${endpoint}`);
      return mockFallback();
    }

    throw error;
  }
}

// =============================================================================
// MODEL CATALOG API
// =============================================================================

export interface FetchModelsParams {
  status?: "ready" | "training" | "failed" | "deprecated";
  type?: string;
  pageSize?: number;
  page?: number;
}

export async function fetchModels(params: FetchModelsParams = {}) {
  const queryParams = new URLSearchParams();
  if (params.status) queryParams.append("status", params.status);
  if (params.type) queryParams.append("type", params.type);
  if (params.pageSize) queryParams.append("page_size", params.pageSize.toString());
  if (params.page) queryParams.append("page", params.page.toString());

  const endpoint = `/api/forecasting/models?${queryParams.toString()}`;

  return apiFetch(
    endpoint,
    { method: "GET" },
    () => getMockModelsList()
  );
}

export async function fetchModelDetail(modelId: string) {
  const endpoint = `/api/forecasting/models/${modelId}`;

  return apiFetch(
    endpoint,
    { method: "GET" },
    () => {
      const mockModel = getMockModelDetail(modelId);
      if (!mockModel) {
        throw new Error(`Model ${modelId} not found`);
      }
      return { model: mockModel };
    }
  );
}

export async function incrementModelUsage(modelId: string) {
  const endpoint = `/api/forecasting/models/${modelId}/usage`;

  return apiFetch(
    endpoint,
    { method: "POST" },
    () => ({ success: true, message: "Usage count incremented" })
  );
}

// =============================================================================
// SCENARIO PRESETS API
// =============================================================================

export async function fetchScenarioPresets(publicOnly: boolean = true) {
  const endpoint = `/api/forecasting/presets${publicOnly ? "?public=true" : ""}`;

  return apiFetch(
    endpoint,
    { method: "GET" },
    () => ({
      presets: getMockScenarioPresets(),
      total: getMockScenarioPresets().length,
    })
  );
}

export async function createScenarioPreset(preset: Partial<ScenarioPreset>) {
  const endpoint = "/api/forecasting/presets";

  return apiFetch(
    endpoint,
    {
      method: "POST",
      body: JSON.stringify(preset),
    },
    () => ({
      preset: {
        id: `preset-${Date.now()}`,
        ...preset,
        createdBy: "current-user",
        usageCount: 0,
      },
    })
  );
}

// =============================================================================
// FORECAST JOBS API
// =============================================================================

export interface CreateForecastJobParams {
  modelId: string;
  techIds: string[];
  scenario: string;
  parameters: {
    horizon: number;
    investmentMultiplier: number;
    adoptionFactor: number;
    regulatoryShock: number;
  };
  createdBy: string;
}

export async function createForecastJob(params: CreateForecastJobParams) {
  const endpoint = "/api/forecasting/jobs";

  return apiFetch(
    endpoint,
    {
      method: "POST",
      body: JSON.stringify(params),
    },
    () => {
      const jobId = `job-${Date.now()}`;
      return {
        jobId,
        message: "Forecast job created successfully",
      };
    }
  );
}

export async function fetchJobStatus(jobId: string) {
  const endpoint = `/api/forecasting/jobs/${jobId}`;

  return apiFetch(
    endpoint,
    { method: "GET" },
    () => {
      // Simulate progressive completion
      const elapsed = Date.now() - parseInt(jobId.split("-")[1]);
      const progress = Math.min(100, Math.floor((elapsed / 10000) * 100));
      
      return {
        job: getMockJobStatus(jobId, progress),
      };
    }
  );
}

export async function fetchJobResults(jobId: string) {
  const endpoint = `/api/forecasting/jobs/${jobId}/results`;

  return apiFetch(
    endpoint,
    { method: "GET" },
    () => ({
      results: [getMockJobResult(jobId)],
    })
  );
}

export async function cancelJob(jobId: string) {
  const endpoint = `/api/forecasting/jobs/${jobId}/cancel`;

  return apiFetch(
    endpoint,
    { method: "POST" },
    () => ({
      success: true,
      message: "Job cancelled successfully",
    })
  );
}

// =============================================================================
// TECHNOLOGIES API
// =============================================================================

export async function fetchTechnologies() {
  const endpoint = "/api/forecasting/technologies";

  return apiFetch(
    endpoint,
    { method: "GET" },
    () => ({
      technologies: getMockTechnologies(),
      total: getMockTechnologies().length,
    })
  );
}

// =============================================================================
// EXPORT SCHEDULES API
// =============================================================================

export async function fetchExportSchedules() {
  const endpoint = "/api/forecasting/export-schedules";

  return apiFetch(
    endpoint,
    { method: "GET" },
    () => ({
      schedules: [],
      total: 0,
    })
  );
}

export async function createExportSchedule(schedule: any) {
  const endpoint = "/api/forecasting/export-schedules";

  return apiFetch(
    endpoint,
    {
      method: "POST",
      body: JSON.stringify(schedule),
    },
    () => ({
      schedule: {
        id: `export-${Date.now()}`,
        ...schedule,
      },
    })
  );
}

// =============================================================================
// SCHEDULED RUNS API
// =============================================================================

export async function fetchScheduledRuns() {
  const endpoint = "/api/forecasting/scheduled-runs";

  return apiFetch(
    endpoint,
    { method: "GET" },
    () => ({
      runs: [],
      total: 0,
    })
  );
}

export async function createScheduledRun(run: any) {
  const endpoint = "/api/forecasting/scheduled-runs";

  return apiFetch(
    endpoint,
    {
      method: "POST",
      body: JSON.stringify(run),
    },
    () => ({
      run: {
        id: `schedule-${Date.now()}`,
        ...run,
      },
    })
  );
}

// =============================================================================
// COMPARISON API
// =============================================================================

export async function compareModels(modelIds: string[], techId: string) {
  const endpoint = "/api/forecasting/compare";

  return apiFetch(
    endpoint,
    {
      method: "POST",
      body: JSON.stringify({ modelIds, techId }),
    },
    () => ({
      comparison: {
        models: modelIds,
        technology: techId,
        results: modelIds.map((id) => getMockJobResult(`comparison-${id}`)),
      },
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
      signal: AbortSignal.timeout(3000),
    });
    return response.ok;
  } catch {
    return false;
  }
}