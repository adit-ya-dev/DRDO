/**
 * Reports API Client with Mock Data Fallback
 * Automatically falls back to mock data when API is unavailable
 */

import {
  getMockReports,
  getMockReportTemplates,
  getMockReportMetrics,
  getMockGeneratedReports,
  getMockScheduledReports,
} from "./reports-mock-data";

import type {
  Report,
  ReportTemplate,
  ReportMetrics,
  GeneratedReport,
  ScheduledReport,
  ExportOptions,
} from "@/types/reports";

// =============================================================================
// CONFIGURATION
// =============================================================================

const USE_MOCK_DATA = process.env.NEXT_PUBLIC_USE_MOCK_REPORTS === "true";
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
    await new Promise((resolve) => setTimeout(resolve, 300)); // Simulate network delay
    return mockFallback();
  }

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 5000); // 5 second timeout

    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...options?.headers,
      },
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      throw new Error(`API Error: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    // Log the error but don't throw it in the console
    if (error instanceof Error && error.name !== 'AbortError') {
      console.warn(`API request failed for ${endpoint}, using mock data fallback`);
    }

    // Fall back to mock data if available
    if (mockFallback) {
      console.log(`[Fallback] Using mock data for ${endpoint}`);
      return mockFallback();
    }

    // If no mock fallback available, throw error
    throw new Error(`API unavailable and no mock data available for ${endpoint}`);
  }
}

// =============================================================================
// REPORTS API
// =============================================================================

export async function fetchReports() {
  const endpoint = "/api/reports";

  return apiFetch(
    endpoint,
    { method: "GET" },
    () => ({
      reports: getMockReports(),
      total: getMockReports().length,
    })
  );
}

export async function fetchReport(reportId: string) {
  const endpoint = `/api/reports/${reportId}`;

  return apiFetch(
    endpoint,
    { method: "GET" },
    () => {
      const report = getMockReports().find((r) => r.id === reportId);
      if (!report) throw new Error("Report not found");
      return { report };
    }
  );
}

export async function createReport(report: Omit<Report, "id" | "createdAt" | "updatedAt">) {
  const endpoint = "/api/reports";

  return apiFetch(
    endpoint,
    {
      method: "POST",
      body: JSON.stringify(report),
    },
    () => ({
      report: {
        ...report,
        id: `report-${Date.now()}`,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
    })
  );
}

export async function updateReport(reportId: string, updates: Partial<Report>) {
  const endpoint = `/api/reports/${reportId}`;

  return apiFetch(
    endpoint,
    {
      method: "PATCH",
      body: JSON.stringify(updates),
    },
    () => ({
      report: {
        ...updates,
        id: reportId,
        updatedAt: new Date().toISOString(),
      },
    })
  );
}

export async function deleteReport(reportId: string) {
  const endpoint = `/api/reports/${reportId}`;

  return apiFetch(
    endpoint,
    { method: "DELETE" },
    () => ({
      success: true,
      reportId,
    })
  );
}

// =============================================================================
// TEMPLATES API
// =============================================================================

export async function fetchTemplates() {
  const endpoint = "/api/reports/templates";

  return apiFetch(
    endpoint,
    { method: "GET" },
    () => ({
      templates: getMockReportTemplates(),
      total: getMockReportTemplates().length,
    })
  );
}

// =============================================================================
// METRICS API
// =============================================================================

export async function fetchMetrics() {
  const endpoint = "/api/reports/metrics";

  return apiFetch(
    endpoint,
    { method: "GET" },
    () => ({
      metrics: getMockReportMetrics(),
    })
  );
}

// =============================================================================
// GENERATION API
// =============================================================================

export async function generateReport(reportId: string, options: ExportOptions) {
  const endpoint = `/api/reports/${reportId}/generate`;

  return apiFetch(
    endpoint,
    {
      method: "POST",
      body: JSON.stringify(options),
    },
    () => ({
      generated: {
        id: `generated-${Date.now()}`,
        reportId,
        version: Math.floor(Math.random() * 10) + 1,
        format: options.format,
        status: "completed" as const,
        fileUrl: `/reports/${reportId}-v${Date.now()}.${options.format}`,
        fileSize: Math.floor(Math.random() * 5000000) + 1000000,
        generatedAt: new Date().toISOString(),
        generatedBy: "user-1",
        downloadCount: 0,
        comments: [],
        metadata: {
          pageCount: Math.floor(Math.random() * 30) + 10,
          dataPoints: Math.floor(Math.random() * 500) + 100,
          technologies: Math.floor(Math.random() * 100) + 50,
        },
      },
    })
  );
}

export async function fetchGeneratedReports(reportId?: string) {
  const endpoint = reportId
    ? `/api/reports/${reportId}/generated`
    : "/api/reports/generated";

  return apiFetch(
    endpoint,
    { method: "GET" },
    () => {
      const reports = getMockGeneratedReports();
      const filtered = reportId
        ? reports.filter((r) => r.reportId === reportId)
        : reports;
      return {
        generated: filtered,
        total: filtered.length,
      };
    }
  );
}

export async function downloadGeneratedReport(generatedId: string) {
  const endpoint = `/api/reports/generated/${generatedId}/download`;

  return apiFetch(
    endpoint,
    { method: "GET" },
    () => ({
      success: true,
      url: `/reports/download/${generatedId}`,
    })
  );
}

export async function deleteGeneratedReport(generatedId: string) {
  const endpoint = `/api/reports/generated/${generatedId}`;

  return apiFetch(
    endpoint,
    { method: "DELETE" },
    () => ({
      success: true,
      generatedId,
    })
  );
}

export async function addComment(generatedId: string, comment: string) {
  const endpoint = `/api/reports/generated/${generatedId}/comments`;

  return apiFetch(
    endpoint,
    {
      method: "POST",
      body: JSON.stringify({ text: comment }),
    },
    () => ({
      comment: {
        id: `comment-${Date.now()}`,
        userId: "user-1",
        userName: "Current User",
        text: comment,
        createdAt: new Date().toISOString(),
      },
    })
  );
}

// =============================================================================
// SCHEDULES API
// =============================================================================

export async function fetchSchedules() {
  const endpoint = "/api/reports/schedules";

  return apiFetch(
    endpoint,
    { method: "GET" },
    () => ({
      schedules: getMockScheduledReports(),
      total: getMockScheduledReports().length,
    })
  );
}

export async function createSchedule(schedule: Omit<ScheduledReport, "id" | "createdAt" | "updatedAt">) {
  const endpoint = "/api/reports/schedules";

  return apiFetch(
    endpoint,
    {
      method: "POST",
      body: JSON.stringify(schedule),
    },
    () => ({
      schedule: {
        ...schedule,
        id: `schedule-${Date.now()}`,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        nextRun: new Date(Date.now() + 86400000).toISOString(), // Tomorrow
      },
    })
  );
}

export async function updateSchedule(scheduleId: string, updates: Partial<ScheduledReport>) {
  const endpoint = `/api/reports/schedules/${scheduleId}`;

  return apiFetch(
    endpoint,
    {
      method: "PATCH",
      body: JSON.stringify(updates),
    },
    () => ({
      schedule: {
        ...updates,
        id: scheduleId,
        updatedAt: new Date().toISOString(),
      },
    })
  );
}

export async function deleteSchedule(scheduleId: string) {
  const endpoint = `/api/reports/schedules/${scheduleId}`;

  return apiFetch(
    endpoint,
    { method: "DELETE" },
    () => ({
      success: true,
      scheduleId,
    })
  );
}

export async function toggleSchedule(scheduleId: string, enabled: boolean) {
  const endpoint = `/api/reports/schedules/${scheduleId}/toggle`;

  return apiFetch(
    endpoint,
    {
      method: "PATCH",
      body: JSON.stringify({ enabled }),
    },
    () => ({
      success: true,
      scheduleId,
      enabled,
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