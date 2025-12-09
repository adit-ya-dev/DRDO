// Real Indian Technology Detail Tracking Data
// Multiple technologies available for tracking

import {
    TechnologyMetadata,
    TRLHistoryEntry,
    TimelineEvent,
    TechSignals,
    Source,
    KnowledgeGraph,
    SCurveData,
    HypeCurveData,
    ForecastModel,
    Comment,
    TechDetailResponse,
    TechSignalsResponse,
    TechSourcesResponse,
    KnowledgeGraphResponse,
    ForecastResponse,
} from "@/types/tech-detail";

// ============================================================================
// AVAILABLE TECHNOLOGIES FOR TRACKING
// ============================================================================

export const AVAILABLE_TECHNOLOGIES = [
    { id: "upi", name: "UPI - Unified Payments Interface", domain: "FinTech" },
    { id: "tejas", name: "Tejas Mk2 Fighter Aircraft", domain: "Defense" },
    { id: "gaganyaan", name: "ISRO Gaganyaan Mission", domain: "Space" },
    { id: "ola-battery", name: "Ola Electric Battery Tech", domain: "Clean Energy" },
];

// Export function to get technology data by ID
export function getTechnologyData(techId: string) {
    switch (techId) {
        case "upi":
            return getUPIData();
        case "tejas":
            return getTejasData();
        case "gaganyaan":
            return getGaganyaanData();
        case "ola-battery":
            return getOlaBatteryData();
        default:
            return getUPIData(); // Default to UPI
    }
}
