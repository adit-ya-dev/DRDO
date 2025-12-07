// types/reports.ts

export type ReportType = 'executive-brief' | 'patent-snapshot' | 'trl-progress' | 'custom';
export type ExportFormat = 'pdf' | 'pptx' | 'csv' | 'json';
export type DeliveryChannel = 'email' | 's3' | 'sharepoint' | 'download';
export type ReportStatus = 'draft' | 'generating' | 'completed' | 'failed' | 'scheduled';
export type RecurrenceType = 'once' | 'daily' | 'weekly' | 'monthly' | 'quarterly';

export interface ReportWidget {
  id: string;
  type: 'chart' | 'table' | 'metric' | 'text' | 'techlist' | 'map';
  title: string;
  config: Record<string, any>;
  position: {
    x: number;
    y: number;
    width: number;
    height: number;
  };
}

export interface ReportTemplate {
  id: string;
  name: string;
  description: string;
  type: ReportType;
  thumbnail: string;
  widgets: ReportWidget[];
  category: 'standard' | 'custom';
  usageCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface Report {
  id: string;
  name: string;
  description: string;
  type: ReportType;
  templateId?: string;
  widgets: ReportWidget[];
  layout: {
    columns: number;
    rows: number;
  };
  filters: ReportFilters;
  styling: ReportStyling;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
  status: ReportStatus;
  lastGenerated?: string;
}

export interface ReportFilters {
  dateRange?: {
    start: string;
    end: string;
  };
  domains?: string[];
  countries?: string[];
  trlRange?: [number, number];
  technologies?: string[];
}

export interface ReportStyling {
  theme: 'light' | 'dark' | 'brand';
  primaryColor: string;
  logo?: string;
  footer?: string;
  headerText?: string;
}

export interface ScheduledReport {
  id: string;
  reportId: string;
  reportName: string;
  enabled: boolean;
  recurrence: RecurrenceType;
  schedule: {
    dayOfWeek?: number; // 0-6 for weekly
    dayOfMonth?: number; // 1-31 for monthly
    time: string; // HH:mm
    timezone: string;
  };
  recipients: string[];
  deliveryChannels: DeliveryConfig[];
  exportFormat: ExportFormat;
  nextRun?: string;
  lastRun?: string;
  createdAt: string;
  updatedAt: string;
}

export interface DeliveryConfig {
  channel: DeliveryChannel;
  enabled: boolean;
  config: {
    // Email
    subject?: string;
    body?: string;
    // S3
    bucket?: string;
    path?: string;
    // SharePoint
    siteUrl?: string;
    libraryPath?: string;
  };
}

export interface GeneratedReport {
  id: string;
  reportId: string;
  reportName: string;
  version: number;
  format: ExportFormat;
  status: 'generating' | 'completed' | 'failed';
  fileUrl?: string;
  fileSize?: number;
  generatedAt: string;
  generatedBy: string;
  downloadCount: number;
  comments: ReportComment[];
  metadata: {
    pageCount?: number;
    dataPoints?: number;
    technologies?: number;
  };
}

export interface ReportComment {
  id: string;
  userId: string;
  userName: string;
  text: string;
  createdAt: string;
}

export interface ExportOptions {
  format: ExportFormat;
  includeCharts: boolean;
  includeRawData: boolean;
  orientation: 'portrait' | 'landscape';
  pageSize: 'A4' | 'letter' | 'legal';
  quality: 'low' | 'medium' | 'high';
}

export interface ReportMetrics {
  totalReports: number;
  activeSchedules: number;
  generatedThisMonth: number;
  totalDownloads: number;
  avgGenerationTime: number; // seconds
  storageUsed: number; // MB
}

export interface ChartConfig {
  type: 'line' | 'bar' | 'pie' | 'scatter' | 'area' | 'treemap';
  dataSource: string;
  xAxis?: string;
  yAxis?: string;
  series?: string[];
  colors?: string[];
  legend: boolean;
  title?: string;
}

export interface TableConfig {
  dataSource: string;
  columns: TableColumn[];
  sortable: boolean;
  searchable: boolean;
  pagination: boolean;
  rowsPerPage: number;
}

export interface TableColumn {
  key: string;
  label: string;
  width?: string;
  align?: 'left' | 'center' | 'right';
  format?: 'text' | 'number' | 'date' | 'currency';
}

export interface MetricConfig {
  label: string;
  value: number | string;
  trend?: {
    direction: 'up' | 'down' | 'neutral';
    value: number;
    period: string;
  };
  icon?: string;
  color?: string;
}

export interface TechListConfig {
  dataSource: string;
  fields: string[];
  sortBy: string;
  limit: number;
  groupBy?: string;
}