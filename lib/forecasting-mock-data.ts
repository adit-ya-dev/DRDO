/**
 * Mock Data Library for Forecasting System
 * Provides comprehensive fallback data when API/database is unavailable
 */

import type {
  ModelCatalogItem,
  ModelDetail,
  ScenarioPreset,
  ForecastJob,
  ForecastResult,
} from "@/types/forecasting";

// =============================================================================
// MODEL CATALOG MOCK DATA
// =============================================================================

export const getMockModelsList = () => {
  const models: ModelCatalogItem[] = [
    {
      id: "model-001",
      name: "TechGrowth Pro",
      version: "2.4.1",
      type: "ml-ensemble",
      description:
        "Advanced ensemble model combining LSTM, Random Forest, and XGBoost for multi-factor technology adoption forecasting",
      status: "ready",
      accuracy: 87.5,
      tags: ["ensemble", "deep-learning", "production"],
      usageCount: 1245,
      isPublished: true,
      createdBy: "AI Research Team",
      lastTrained: "2024-11-15T10:00:00Z",
    },
    {
      id: "model-002",
      name: "Bass Model Enhanced",
      version: "3.1.0",
      type: "statistical",
      description:
        "Enhanced Bass diffusion model with dynamic parameters and market segmentation capabilities",
      status: "ready",
      accuracy: 82.3,
      tags: ["bass-diffusion", "market-dynamics", "validated"],
      usageCount: 892,
      isPublished: true,
      createdBy: "Analytics Team",
      lastTrained: "2024-11-10T14:30:00Z",
    },
    {
      id: "model-003",
      name: "S-Curve Predictor",
      version: "1.8.2",
      type: "statistical",
      description:
        "Logistic S-curve model optimized for early-stage technology maturity prediction",
      status: "ready",
      accuracy: 79.8,
      tags: ["s-curve", "early-stage", "simple"],
      usageCount: 654,
      isPublished: true,
      createdBy: "Data Science Team",
      lastTrained: "2024-11-05T09:15:00Z",
    },
    {
      id: "model-004",
      name: "DeepTech Transformer",
      version: "1.2.0",
      type: "deep-learning",
      description:
        "Transformer-based model leveraging attention mechanisms for complex technology trajectory forecasting",
      status: "training",
      accuracy: 91.2,
      tags: ["transformer", "attention", "experimental"],
      usageCount: 87,
      isPublished: false,
      createdBy: "ML Research Lab",
      lastTrained: "2024-11-18T16:45:00Z",
    },
    {
      id: "model-005",
      name: "Patent Signal Analyzer",
      version: "2.0.3",
      type: "ml-ensemble",
      description:
        "Specialized model analyzing patent filing patterns and citation networks for technology maturity assessment",
      status: "ready",
      accuracy: 85.6,
      tags: ["patents", "nlp", "specialized"],
      usageCount: 423,
      isPublished: true,
      createdBy: "IP Analytics Team",
      lastTrained: "2024-11-12T11:20:00Z",
    },
  ];

  return {
    models,
    total: models.length,
    page: 1,
    pageSize: 50,
  };
};

// =============================================================================
// MODEL DETAIL MOCK DATA
// =============================================================================

export const getMockModelDetail = (modelId: string): ModelDetail | null => {
  const catalogItem = getMockModelsList().models.find((m) => m.id === modelId);
  if (!catalogItem) return null;

  const baseDetail: ModelDetail = {
    ...catalogItem,
    longDescription: `${catalogItem.description}. This model has been trained on extensive historical data and validated across multiple technology domains. It incorporates advanced feature engineering and hyperparameter optimization to deliver reliable forecasts.`,
    training: {
      lastTrained: catalogItem.lastTrained,
      trainingDuration: "4h 32m",
      datasetSize: 15420,
      dataSources: [
        "USPTO Patent Database (2010-2024)",
        "PubMed Research Publications",
        "Crunchbase Funding Data",
        "Industry Market Reports",
        "Government R&D Statistics",
      ],
      features: [
        "Patent Filing Rate",
        "Citation Network Density",
        "Venture Capital Investment",
        "Publication Velocity",
        "Market Sentiment Score",
        "Regulatory Environment Index",
        "Technical Readiness Level",
        "Competitive Landscape",
        "Academic Interest Trend",
        "Government Funding Level",
      ],
      hyperparameters: {
        learning_rate: 0.001,
        batch_size: 32,
        epochs: 100,
        dropout: 0.2,
        regularization: "L2",
      },
    },
    performance: {
      accuracy: catalogItem.accuracy,
      mae: 2.3,
      rmse: 3.8,
      r2Score: 0.89,
      confidenceInterval: [82, 93],
      validationSamples: 3084,
    },
    metadata: {
      createdBy: catalogItem.createdBy,
      createdAt: "2023-08-15T10:00:00Z",
      lastModified: catalogItem.lastTrained,
      approvedBy: "Chief Data Officer",
      approvalDate: "2024-11-16T14:00:00Z",
      usageCount: catalogItem.usageCount,
      avgRunTime: "2m 15s",
    },
    provenance: {
      codeVersion: catalogItem.version,
      repository: "https://github.com/company/forecasting-models",
      commit: "a3f2d91",
      dependencies: {
        "scikit-learn": "1.3.0",
        tensorflow: "2.14.0",
        pandas: "2.1.0",
        numpy: "1.24.3",
      },
      environment: {
        python: "3.11.4",
        cuda: "11.8",
        os: "Ubuntu 22.04",
      },
    },
    changelog: [
      {
        version: catalogItem.version,
        date: "2024-11-15",
        changes: [
          "Improved accuracy by 3.2% through better feature engineering",
          "Added support for uncertainty quantification",
          "Optimized inference speed by 40%",
        ],
        author: catalogItem.createdBy,
      },
      {
        version: "2.4.0",
        date: "2024-10-20",
        changes: [
          "Integrated new patent citation data source",
          "Fixed bug in regulatory environment scoring",
          "Updated hyperparameters based on recent validation",
        ],
        author: catalogItem.createdBy,
      },
    ],
  };

  return baseDetail;
};

// =============================================================================
// SCENARIO PRESETS MOCK DATA
// =============================================================================

export const getMockScenarioPresets = (): ScenarioPreset[] => {
  return [
    {
      id: "preset-001",
      name: "Conservative",
      type: "conservative",
      description: "Risk-averse scenario with slower adoption and lower investment",
      parameters: {
        horizon: 10,
        investmentMultiplier: 0.7,
        adoptionFactor: 0.6,
        regulatoryShock: -0.3,
      },
      isPublic: true,
      createdBy: "System",
      usageCount: 342,
    },
    {
      id: "preset-002",
      name: "Baseline",
      type: "baseline",
      description: "Standard scenario with moderate growth and normal market conditions",
      parameters: {
        horizon: 10,
        investmentMultiplier: 1.0,
        adoptionFactor: 1.0,
        regulatoryShock: 0.0,
      },
      isPublic: true,
      createdBy: "System",
      usageCount: 1847,
    },
    {
      id: "preset-003",
      name: "Optimistic",
      type: "optimistic",
      description: "Accelerated growth with strong market support and favorable conditions",
      parameters: {
        horizon: 10,
        investmentMultiplier: 1.5,
        adoptionFactor: 1.4,
        regulatoryShock: 0.5,
      },
      isPublic: true,
      createdBy: "System",
      usageCount: 523,
    },
    {
      id: "preset-004",
      name: "Breakthrough Scenario",
      type: "optimistic",
      description: "Major technological breakthrough accelerates adoption significantly",
      parameters: {
        horizon: 8,
        investmentMultiplier: 2.0,
        adoptionFactor: 1.8,
        regulatoryShock: 0.7,
      },
      isPublic: true,
      createdBy: "Research Team",
      usageCount: 156,
    },
  ];
};

// =============================================================================
// FORECAST JOB MOCK DATA
// =============================================================================

export const getMockJobResult = (jobId: string): ForecastResult => {
  return {
    id: jobId,
    techName: "UPI (Unified Payments Interface)",
    model: "TechGrowth Pro v2.4.1",
    timestamp: new Date().toISOString(),
    status: "success",
    confidence: 92,
    timeHorizon: "2025-2035",
    predictions: {
      adoptionRate2025: 5.2,
      adoptionRate2030: 23.8,
      adoptionRate2035: 68.4,
      peakYear: 2034,
      marketSize2030: 52.3,
      trlProgression: [
        { year: 2025, trl: 5 },
        { year: 2026, trl: 6 },
        { year: 2028, trl: 7 },
        { year: 2030, trl: 8 },
        { year: 2033, trl: 9 },
      ],
    },
    insights: [
      {
        type: "opportunity",
        title: "Early Market Entry Window",
        description:
          "Current adoption rate suggests a 3-5 year window for strategic positioning before mass market entry",
        confidence: 82,
      },
      {
        type: "risk",
        title: "Technical Barrier Uncertainty",
        description:
          "Quantum error correction remains a critical challenge that could delay widespread adoption by 2-3 years",
        confidence: 76,
      },
      {
        type: "trend",
        title: "Investment Acceleration",
        description:
          "VC funding increased 245% in past 24 months, indicating strong market confidence",
        confidence: 91,
      },
    ],
    uncertainties: [
      {
        factor: "Breakthrough in Error Correction",
        impact: "high",
        description:
          "Major advance in quantum error correction could accelerate adoption by 3-5 years",
      },
      {
        factor: "Regulatory Framework Development",
        impact: "medium",
        description:
          "Unclear regulatory landscape may slow enterprise adoption in certain sectors",
      },
      {
        factor: "Competitive Technology Emergence",
        impact: "medium",
        description:
          "Alternative computing paradigms could shift market dynamics",
      },
    ],
    metrics: {
      adoptionShare: [
        { year: 2025, value: 5.2 },
        { year: 2026, value: 8.7 },
        { year: 2027, value: 12.4 },
        { year: 2028, value: 17.9 },
        { year: 2029, value: 20.6 },
        { year: 2030, value: 23.8 },
        { year: 2031, value: 32.1 },
        { year: 2032, value: 45.3 },
        { year: 2033, value: 58.9 },
        { year: 2034, value: 68.4 },
        { year: 2035, value: 65.2 },
      ],
      marketSize: [
        { year: 2025, value: 8.5 },
        { year: 2026, value: 14.2 },
        { year: 2027, value: 21.6 },
        { year: 2028, value: 32.8 },
        { year: 2029, value: 42.1 },
        { year: 2030, value: 52.3 },
        { year: 2031, value: 68.7 },
        { year: 2032, value: 89.4 },
        { year: 2033, value: 112.8 },
        { year: 2034, value: 138.2 },
        { year: 2035, value: 156.4 },
      ],
      confidenceScore: 85,
      peakAdoptionYear: 2034,
    },
    explainability: {
      featureImportance: [
        { feature: "Patent Filing Rate", importance: 0.35 },
        { feature: "VC Investment", importance: 0.28 },
        { feature: "Publication Velocity", importance: 0.22 },
        { feature: "Technical Barriers", importance: 0.15 },
      ],
      keyDrivers: [
        "Rapid increase in quantum computing patents (245% growth 2020-2024)",
        "$2.3B in venture capital investment in 2024 alone",
        "1,200+ peer-reviewed papers published in 2024",
      ],
    },
  };
};

export const getMockJobStatus = (jobId: string, progress: number): ForecastJob => {
  const status: "pending" | "running" | "completed" | "failed" =
    progress < 20
      ? "pending"
      : progress < 100
        ? "running"
        : "completed";

  return {
    id: jobId,
    modelId: "model-001",
    techIds: ["tech-001"],
    scenario: "baseline",
    status,
    progress,
    createdAt: new Date(Date.now() - 120000).toISOString(),
    startedAt: new Date(Date.now() - 90000).toISOString(),
    completedAt: progress === 100 ? new Date().toISOString() : undefined,
    estimatedTimeRemaining: progress < 100 ? `${Math.ceil((100 - progress) / 10)}m` : "0m",
    createdBy: "current-user",
  };
};

// =============================================================================
// AVAILABLE TECHNOLOGIES MOCK DATA
// =============================================================================

// Real Indian Technologies for Forecasting
export const getMockTechnologies = () => {
  return [
    {
      id: "tech-001",
      name: "UPI (Unified Payments Interface)",
      trl: 9,
      description: "India's revolutionary real-time payment system",
    },
    {
      id: "tech-002",
      name: "Tejas Mk2 Fighter Aircraft",
      trl: 7,
      description: "Indigenous 4.5 generation fighter aircraft by HAL",
    },
    {
      id: "tech-003",
      name: "ISRO Gaganyaan Human Spaceflight",
      trl: 7,
      description: "India's first human spaceflight mission",
    },
    {
      id: "tech-004",
      name: "IISc Perovskite Solar Cells",
      trl: 5,
      description: "High-efficiency solar cells developed at IISc Bangalore",
    },
    {
      id: "tech-005",
      name: "DRDO AESA Radar Technology",
      trl: 8,
      description: "Indigenous AESA radar for fighter aircraft",
    },
    {
      id: "tech-006",
      name: "Ola Electric Battery Technology",
      trl: 8,
      description: "Advanced battery technology for electric vehicles",
    },
    {
      id: "tech-007",
      name: "Agnikul 3D-Printed Rocket Engine",
      trl: 7,
      description: "World's first 3D-printed rocket engine by Indian startup",
    },
    {
      id: "tech-008",
      name: "BARC Thorium Nuclear Reactor",
      trl: 6,
      description: "Advanced thorium-based nuclear reactor technology",
    },
  ];
};

// =============================================================================
// EXPORT SCHEDULE MOCK DATA
// =============================================================================

export const getMockExportSchedules = () => {
  return [
    {
      id: "export-001",
      name: "Weekly Executive Report",
      format: "pdf" as const,
      frequency: "weekly" as const,
      destination: "email" as const,
      recipients: ["exec-team@company.com"],
      nextExport: new Date(Date.now() + 86400000 * 2).toISOString(),
      lastExport: new Date(Date.now() - 86400000 * 5).toISOString(),
      status: "active" as const,
      includeCharts: true,
      includeRawData: false,
      filters: {
        technologies: ["Quantum Computing", "AI"],
        minConfidence: 70,
      },
    },
  ];
};

// =============================================================================
// SCHEDULED RUNS MOCK DATA
// =============================================================================

export const getMockScheduledRuns = () => {
  return [
    {
      id: "schedule-001",
      name: "Weekly Quantum Computing Update",
      technology: "Quantum Computing",
      model: "TechGrowth Pro",
      frequency: "weekly" as const,
      nextRun: new Date(Date.now() + 86400000 * 2).toISOString(),
      lastRun: new Date(Date.now() - 86400000 * 5).toISOString(),
      status: "active" as const,
      config: {
        scenario: "baseline",
        timeHorizon: "10-year",
        includeUncertainty: true,
        autoExport: true,
      },
      notifications: {
        email: true,
        slack: true,
      },
      history: [
        {
          date: new Date(Date.now() - 86400000 * 5).toISOString(),
          status: "success" as const,
          duration: 245,
        },
        {
          date: new Date(Date.now() - 86400000 * 12).toISOString(),
          status: "success" as const,
          duration: 238,
        },
      ],
    },
  ];
};