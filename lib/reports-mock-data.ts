/**
 * Mock Data for Reports System
 * Used when API is unavailable or in mock mode
 */

import type {
  Report,
  ReportTemplate,
  ReportMetrics,
  GeneratedReport,
  ScheduledReport,
} from "@/types/reports";

// =============================================================================
// MOCK REPORTS
// =============================================================================

export const mockReports: Report[] = [
  {
    id: "report-1",
    name: "Q4 Technology Trends",
    description: "Executive brief on emerging technologies in Q4 2024",
    type: "executive-brief",
    templateId: "template-1",
    widgets: [
      {
        id: "widget-1",
        type: "chart",
        title: "Technology Adoption Rate",
        config: {},
        position: { x: 0, y: 0, width: 6, height: 4 },
      },
      {
        id: "widget-2",
        type: "table",
        title: "Top Technologies",
        config: {},
        position: { x: 6, y: 0, width: 6, height: 4 },
      },
    ],
    layout: { columns: 12, rows: 12 },
    filters: {},
    styling: { theme: "light", primaryColor: "#3b82f6" },
    status: "completed",
    createdBy: "user-1",
    createdAt: "2024-10-15T10:00:00Z",
    updatedAt: "2024-11-20T14:30:00Z",
    lastGenerated: "2024-11-20T14:30:00Z",
  },
  {
    id: "report-2",
    name: "Patent Activity Dashboard",
    description: "Monthly patent filing analysis across key domains",
    type: "patent-snapshot",
    templateId: "template-2",
    widgets: [
      {
        id: "widget-3",
        type: "chart",
        title: "Patent Filings by Domain",
        config: {},
        position: { x: 0, y: 0, width: 8, height: 5 },
      },
      {
        id: "widget-4",
        type: "metric",
        title: "Total Patents",
        config: {},
        position: { x: 8, y: 0, width: 4, height: 2 },
      },
    ],
    layout: { columns: 12, rows: 12 },
    filters: {},
    styling: { theme: "light", primaryColor: "#3b82f6" },
    status: "scheduled",
    createdBy: "user-1",
    createdAt: "2024-09-01T08:00:00Z",
    updatedAt: "2024-11-15T09:00:00Z",
    lastGenerated: "2024-11-01T09:00:00Z",
  },
  {
    id: "report-3",
    name: "TRL Progress Report",
    description: "Technology readiness level tracking for key projects",
    type: "trl-progress",
    templateId: "template-3",
    widgets: [
      {
        id: "widget-5",
        type: "chart",
        title: "TRL Progress Over Time",
        config: {},
        position: { x: 0, y: 0, width: 12, height: 6 },
      },
    ],
    layout: { columns: 12, rows: 12 },
    filters: {},
    styling: { theme: "light", primaryColor: "#3b82f6" },
    status: "draft",
    createdBy: "user-1",
    createdAt: "2024-11-25T15:00:00Z",
    updatedAt: "2024-11-25T15:00:00Z",
  },
];

export function getMockReports() {
  return mockReports;
}

// =============================================================================
// MOCK TEMPLATES
// =============================================================================

export const mockReportTemplates: ReportTemplate[] = [
  {
    id: "template-1",
    name: "Executive Brief",
    description: "High-level overview for leadership and stakeholders",
    type: "executive-brief",
    thumbnail: "/templates/executive-brief.png",
    widgets: [
      {
        id: "widget-t1-1",
        type: "text",
        title: "Executive Summary",
        config: {},
        position: { x: 0, y: 0, width: 12, height: 3 },
      },
      {
        id: "widget-t1-2",
        type: "chart",
        title: "Key Metrics",
        config: {},
        position: { x: 0, y: 3, width: 6, height: 4 },
      },
      {
        id: "widget-t1-3",
        type: "table",
        title: "Top Technologies",
        config: {},
        position: { x: 6, y: 3, width: 6, height: 4 },
      },
    ],
    category: "leadership",
    usageCount: 47,
    createdAt: "2024-01-15T10:00:00Z",
    updatedAt: "2024-01-15T10:00:00Z",
  },
  {
    id: "template-2",
    name: "Patent Snapshot",
    description: "Patent activity and filing trends analysis",
    type: "patent-snapshot",
    thumbnail: "/templates/patent-snapshot.png",
    widgets: [
      {
        id: "widget-t2-1",
        type: "chart",
        title: "Patent Filings by Month",
        config: {},
        position: { x: 0, y: 0, width: 8, height: 5 },
      },
      {
        id: "widget-t2-2",
        type: "metric",
        title: "Total Patents",
        config: {},
        position: { x: 8, y: 0, width: 4, height: 2 },
      },
      {
        id: "widget-t2-3",
        type: "table",
        title: "Top Assignees",
        config: {},
        position: { x: 0, y: 5, width: 12, height: 4 },
      },
    ],
    category: "analysis",
    usageCount: 32,
    createdAt: "2024-02-01T10:00:00Z",
    updatedAt: "2024-02-01T10:00:00Z",
  },
  {
    id: "template-3",
    name: "TRL Progress",
    description: "Technology readiness level tracking and milestones",
    type: "trl-progress",
    thumbnail: "/templates/trl-progress.png",
    widgets: [
      {
        id: "widget-t3-1",
        type: "chart",
        title: "TRL Distribution",
        config: {},
        position: { x: 0, y: 0, width: 6, height: 5 },
      },
      {
        id: "widget-t3-2",
        type: "techlist",
        title: "Technologies by TRL",
        config: {},
        position: { x: 6, y: 0, width: 6, height: 5 },
      },
    ],
    category: "tracking",
    usageCount: 28,
    createdAt: "2024-03-10T10:00:00Z",
    updatedAt: "2024-03-10T10:00:00Z",
  },
  {
    id: "template-4",
    name: "Competitive Landscape",
    description: "Market analysis and competitor tracking",
    type: "competitive-analysis",
    thumbnail: "/templates/competitive-landscape.png",
    widgets: [
      {
        id: "widget-t4-1",
        type: "map",
        title: "Global Distribution",
        config: {},
        position: { x: 0, y: 0, width: 12, height: 6 },
      },
      {
        id: "widget-t4-2",
        type: "table",
        title: "Key Competitors",
        config: {},
        position: { x: 0, y: 6, width: 12, height: 4 },
      },
    ],
    category: "analysis",
    usageCount: 19,
    createdAt: "2024-04-20T10:00:00Z",
    updatedAt: "2024-04-20T10:00:00Z",
  },
];

export function getMockReportTemplates() {
  return mockReportTemplates;
}

// =============================================================================
// MOCK METRICS
// =============================================================================

export const mockReportMetrics: ReportMetrics = {
  totalReports: 12,
  generatedThisMonth: 24,
  totalDownloads: 186,
  activeSchedules: 5,
  avgGenerationTime: 4.2,
  storageUsed: 247.8,
};

export function getMockReportMetrics() {
  return mockReportMetrics;
}

// =============================================================================
// MOCK GENERATED REPORTS
// =============================================================================

export const mockGeneratedReports: GeneratedReport[] = [
  {
    id: "generated-1",
    reportId: "report-1",
    reportName: "Q4 Technology Trends",
    version: 3,
    format: "pdf",
    status: "completed",
    fileUrl: "/reports/q4-tech-trends-v3.pdf",
    fileSize: 2847362,
    generatedAt: "2024-11-20T14:30:00Z",
    generatedBy: "user-1",
    downloadCount: 12,
    comments: [
      {
        id: "comment-1",
        userId: "user-2",
        userName: "Sarah Chen",
        text: "Great analysis! Can we add more detail on AI trends?",
        createdAt: "2024-11-20T15:00:00Z",
      },
    ],
    metadata: {
      pageCount: 18,
      dataPoints: 342,
      technologies: 87,
    },
  },
  {
    id: "generated-2",
    reportId: "report-1",
    reportName: "Q4 Technology Trends",
    version: 2,
    format: "pptx",
    status: "completed",
    fileUrl: "/reports/q4-tech-trends-v2.pptx",
    fileSize: 5239847,
    generatedAt: "2024-11-15T10:00:00Z",
    generatedBy: "user-1",
    downloadCount: 8,
    comments: [],
    metadata: {
      pageCount: 24,
      dataPoints: 312,
      technologies: 79,
    },
  },
  {
    id: "generated-3",
    reportId: "report-2",
    reportName: "Patent Activity Dashboard",
    version: 1,
    format: "pdf",
    status: "completed",
    fileUrl: "/reports/patent-activity-v1.pdf",
    fileSize: 1923456,
    generatedAt: "2024-11-01T09:00:00Z",
    generatedBy: "user-1",
    downloadCount: 15,
    comments: [
      {
        id: "comment-2",
        userId: "user-3",
        userName: "Michael Johnson",
        text: "The patent filing trends are very insightful.",
        createdAt: "2024-11-01T11:30:00Z",
      },
      {
        id: "comment-3",
        userId: "user-1",
        userName: "Current User",
        text: "Thanks! Let me know if you need more granular data.",
        createdAt: "2024-11-01T14:00:00Z",
      },
    ],
    metadata: {
      pageCount: 12,
      dataPoints: 234,
      technologies: 56,
    },
  },
];

export function getMockGeneratedReports() {
  return mockGeneratedReports;
}

// =============================================================================
// MOCK SCHEDULED REPORTS
// =============================================================================

export const mockScheduledReports: ScheduledReport[] = [
  {
    id: "schedule-1",
    reportId: "report-1",
    reportName: "Q4 Technology Trends",
    enabled: true,
    recurrence: "weekly",
    schedule: {
      dayOfWeek: 1, // Monday
      time: "09:00",
      timezone: "America/New_York",
    },
    recipients: ["sarah@company.com", "michael@company.com", "team@company.com"],
    deliveryChannels: [
      { channel: "email", enabled: true, config: {} },
      { channel: "s3", enabled: true, config: { bucket: "reports-bucket" } },
    ],
    exportFormat: "pdf",
    nextRun: "2024-12-09T09:00:00Z",
    lastRun: "2024-12-02T09:00:00Z",
    createdAt: "2024-10-01T10:00:00Z",
    updatedAt: "2024-11-15T14:00:00Z",
  },
  {
    id: "schedule-2",
    reportId: "report-2",
    reportName: "Patent Activity Dashboard",
    enabled: true,
    recurrence: "monthly",
    schedule: {
      dayOfMonth: 1,
      time: "08:00",
      timezone: "America/New_York",
    },
    recipients: ["patents@company.com", "legal@company.com"],
    deliveryChannels: [
      { channel: "email", enabled: true, config: {} },
      { channel: "sharepoint", enabled: true, config: { site: "patents" } },
    ],
    exportFormat: "pptx",
    nextRun: "2025-01-01T08:00:00Z",
    lastRun: "2024-12-01T08:00:00Z",
    createdAt: "2024-09-01T10:00:00Z",
    updatedAt: "2024-11-01T09:00:00Z",
  },
  {
    id: "schedule-3",
    reportId: "report-1",
    reportName: "Q4 Technology Trends",
    enabled: false,
    recurrence: "daily",
    schedule: {
      time: "18:00",
      timezone: "America/Los_Angeles",
    },
    recipients: ["archive@company.com"],
    deliveryChannels: [
      { channel: "s3", enabled: true, config: { bucket: "daily-reports" } },
    ],
    exportFormat: "json",
    nextRun: undefined,
    lastRun: "2024-11-20T18:00:00Z",
    createdAt: "2024-11-10T10:00:00Z",
    updatedAt: "2024-11-21T09:00:00Z",
  },
];

export function getMockScheduledReports() {
  return mockScheduledReports;
}