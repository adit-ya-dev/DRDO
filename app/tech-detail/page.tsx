"use client";

import { useState, useEffect } from "react";
import { ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";

import TechHeader from "./components/TechHeader";
import EvidenceTimeline from "./components/EvidenceTimeline";
import TRLProgressionTracker from "./components/TRLProgressionTracker";
import ChartsArea from "./components/ChartsArea";
import KnowledgeGraphViewer from "./components/KnowledgeGraphViewer";
import SourceList from "./components/SourceList";
import ForecastControls from "./components/ForecastControls";
import NotesCollaboration from "./components/NotesCollaboration";
import ExportPanel from "./components/ExportPanel";
import LoadingState from "./components/LoadingState";

// Type definitions (same as before)
type TechnologyMetadata = {
  id: string;
  name: string;
  canonicalSummary: string;
  domains: string[];
  currentTRL: number;
  confidence: string;
  lastUpdated: string;
  isWatched: boolean;
  relatedTechCount: number;
  sourceCount: number;
};

type TRLHistoryEntry = {
  trl: number;
  date: string;
  confidence: string;
  evidenceIds: string[];
  reasoning: string;
  keyMilestones: string[];
};

type Comment = {
  id: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  content: string;
  createdAt: string;
  updatedAt?: string;
  isPinned: boolean;
  attachedSourceIds?: string[];
  replies?: Comment[];
};

export default function TechDetailPage() {
  const router = useRouter();

  const [loading, setLoading] = useState(true);
  const [metadata, setMetadata] = useState<TechnologyMetadata | null>(null);
  const [trlHistory, setTrlHistory] = useState<TRLHistoryEntry[]>([]);
  const [signals, setSignals] = useState<any>(null);
  const [sources, setSources] = useState<any[]>([]);
  const [knowledgeGraph, setKnowledgeGraph] = useState<any>(null);
  const [sCurveData, setSCurveData] = useState<any>(null);
  const [hypeCurveData, setHypeCurveData] = useState<any>(null);
  const [forecastModel, setForecastModel] = useState<any>(null);
  const [comments, setComments] = useState<Comment[]>([]);
  const [timelineEvents, setTimelineEvents] = useState<any[]>([]); // ← NEW STATE

  const [selectedSourceIds, setSelectedSourceIds] = useState<string[]>([]);
  const [highlightedEvidenceIds, setHighlightedEvidenceIds] = useState<string[]>([]);
  const [currentTechId, setCurrentTechId] = useState<string>("upi");

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      await new Promise((r) => setTimeout(r, 800));

      try {
        const mockDataModule = await import("@/lib/tech-detail-mock-data");

        const techDetail = mockDataModule.getMockTechDetail(currentTechId);
        const techSignals = mockDataModule.getMockTechSignals(currentTechId);
        const techSources = mockDataModule.getMockTechSources(currentTechId);
        const graphData = mockDataModule.getMockKnowledgeGraph(currentTechId);
        const forecastData = mockDataModule.getMockForecast(currentTechId);

        // ← NOW SAFE: get timeline events here
        const events = mockDataModule.getMockTimelineEvents?.(currentTechId) || [];

        setMetadata(techDetail.metadata);
        setTrlHistory(techDetail.trlHistory);
        setSignals(techSignals.signals);
        setSources(techSources.sources);
        setKnowledgeGraph(graphData.graph);
        setSCurveData(forecastData.sCurve);
        setHypeCurveData(forecastData.hypeCurve);
        setForecastModel(forecastData.model);
        setComments(mockDataModule.mockComments || []);
        setTimelineEvents(events); // ← store it in state
      } catch (error) {
        console.error("Failed to load mock data:", error);
        // Fallback minimal data
        setMetadata({
          id: "fallback",
          name: "Example Technology",
          canonicalSummary: "Demo technology data",
          domains: ["Demo"],
          currentTRL: 5,
          confidence: "medium",
          lastUpdated: new Date().toISOString(),
          isWatched: false,
          relatedTechCount: 0,
          sourceCount: 0,
        });
        setTimelineEvents([]); // prevent crash
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [currentTechId]);

  const handleWatchToggle = () => {
    if (metadata) {
      setMetadata({ ...metadata, isWatched: !metadata.isWatched });
    }
  };

  const handleSourceSelect = (sourceIds: string[]) => {
    setSelectedSourceIds(sourceIds);
  };

  const handleEvidenceHighlight = (evidenceIds: string[]) => {
    setHighlightedEvidenceIds(evidenceIds);
    if (evidenceIds.length > 0) {
      document.getElementById("source-list")?.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleTRLClick = (trlEntry: TRLHistoryEntry) => {
    setHighlightedEvidenceIds(trlEntry.evidenceIds);
    handleEvidenceHighlight(trlEntry.evidenceIds);
  };

  const handleForecastRun = (model: string, scenario: string) => {
    console.log("Running forecast:", model, scenario);
  };

  if (loading) return <LoadingState />;
  if (!metadata) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-semibold">Technology Not Found</h2>
          <p className="text-muted-foreground">Could not load data.</p>
        </div>
      </div>
    );
  }

  const AVAILABLE_TECHNOLOGIES = [

    { id: "ola-battery", name: "Ola Battery", icon: "" },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Sticky Nav */}
      <div className="sticky top-0 z-40 border-b bg-card/95 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 py-3 space-y-3">
          <button
            onClick={() => router.back()}
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            <span className="hidden md:inline">Back to Tech Explorer</span>
            <span className="md:hidden">Back</span>
          </button>

          <div>
            <div className="text-xs font-medium text-muted-foreground mb-2">
              SWITCH TECHNOLOGY
            </div>
            <div className="flex flex-wrap gap-2">
              {AVAILABLE_TECHNOLOGIES.map((tech) => (
                <button
                  key={tech.id}
                  onClick={() => setCurrentTechId(tech.id)}
                  className={`px-3 py-1.5 rounded-lg border text-sm font-medium transition-all ${currentTechId === tech.id
                    ? "bg-primary text-primary-foreground border-primary"
                    : "bg-background border-border hover:bg-muted"
                    }`}
                >
                  <span>{tech.icon}</span> {tech.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6 space-y-6">
        <TechHeader metadata={metadata} onWatchToggle={handleWatchToggle} />

        {trlHistory.length > 0 && (
          <TRLProgressionTracker
            trlHistory={trlHistory}
            onTRLClick={handleTRLClick}
            highlightedEvidenceIds={highlightedEvidenceIds}
          />
        )}

        {/* FIXED: Now uses state, never undefined */}
        <EvidenceTimeline
          events={timelineEvents}
          onEvidenceHighlight={handleEvidenceHighlight}
          highlightedEvidenceIds={highlightedEvidenceIds}
        />

        {signals && sCurveData && hypeCurveData && (
          <ChartsArea
            signals={signals}
            sCurveData={sCurveData}
            hypeCurveData={hypeCurveData}
          />
        )}

        {knowledgeGraph && <KnowledgeGraphViewer graph={knowledgeGraph} techId={currentTechId} />}

        {forecastModel && (
          <ForecastControls model={forecastModel} onForecastRun={handleForecastRun} />
        )}

        {sources.length > 0 && (
          <SourceList
            sources={sources}
            selectedSourceIds={selectedSourceIds}
            highlightedEvidenceIds={highlightedEvidenceIds}
            onSourceSelect={handleSourceSelect}
          />
        )}

        <NotesCollaboration comments={comments} techId={currentTechId} />

        <ExportPanel techId={currentTechId} techName={metadata.name} />

        <div className="h-8" />
      </div>
    </div>
  );
}