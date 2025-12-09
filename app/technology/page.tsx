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
import {
  getMockTechDetail,
  getMockTechSignals,
  getMockTechSources,
  getMockKnowledgeGraph,
  getMockForecast,
  mockComments,
} from "@/lib/tech-detail-mock-data";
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
} from "@/types/tech-detail";

export default function TechDetailPage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [metadata, setMetadata] = useState<TechnologyMetadata | null>(null);
  const [trlHistory, setTrlHistory] = useState<TRLHistoryEntry[]>([]);
  const [signals, setSignals] = useState<TechSignals | null>(null);
  const [sources, setSources] = useState<Source[]>([]);
  const [knowledgeGraph, setKnowledgeGraph] = useState<KnowledgeGraph | null>(null);
  const [sCurveData, setSCurveData] = useState<SCurveData | null>(null);
  const [hypeCurveData, setHypeCurveData] = useState<HypeCurveData | null>(null);
  const [forecastModel, setForecastModel] = useState<ForecastModel | null>(null);
  const [comments, setComments] = useState<Comment[]>([]);
  const [selectedSourceIds, setSelectedSourceIds] = useState<string[]>([]);
  const [highlightedEvidenceIds, setHighlightedEvidenceIds] = useState<string[]>([]);

  useEffect(() => {
    // Simulate API calls
    const loadData = async () => {
      setLoading(true);

      // Simulate network delay
      await new Promise(resolve => setTimeout(resolve, 800));

      const techDetail = getMockTechDetail(params.id);
      const techSignals = getMockTechSignals(params.id);
      const techSources = getMockTechSources(params.id);
      const graphData = getMockKnowledgeGraph(params.id);
      const forecastData = getMockForecast(params.id);

      setMetadata(techDetail.metadata);
      setTrlHistory(techDetail.trlHistory);
      setSignals(techSignals.signals);
      setSources(techSources.sources);
      setKnowledgeGraph(graphData.graph);
      setSCurveData(forecastData.sCurve);
      setHypeCurveData(forecastData.hypeCurve);
      setForecastModel(forecastData.model);
      setComments(mockComments);

      setLoading(false);
    };

    loadData();
  }, [params.id]);

  const handleWatchToggle = () => {
    if (metadata) {
      setMetadata({
        ...metadata,
        isWatched: !metadata.isWatched,
      });
    }
  };

  const handleSourceSelect = (sourceIds: string[]) => {
    setSelectedSourceIds(sourceIds);
  };

  const handleEvidenceHighlight = (evidenceIds: string[]) => {
    setHighlightedEvidenceIds(evidenceIds);

    // Auto-scroll to sources if evidence is clicked
    if (evidenceIds.length > 0) {
      const sourceListElement = document.getElementById("source-list");
      if (sourceListElement) {
        sourceListElement.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  };

  const handleTRLClick = (trlEntry: TRLHistoryEntry) => {
    // Highlight evidence that supports this TRL level
    setHighlightedEvidenceIds(trlEntry.evidenceIds);
    handleEvidenceHighlight(trlEntry.evidenceIds);
  };

  const handleForecastRun = async (model: string, scenario: string) => {
    // Simulate forecast API call
    console.log("Running forecast with model:", model, "scenario:", scenario);
    // In production, this would call POST /api/techs/:id/forecast
  };

  if (loading) {
    return <LoadingState />;
  }

  if (!metadata) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-semibold text-foreground mb-2">Technology Not Found</h2>
          <p className="text-muted-foreground mb-4">The requested technology could not be loaded.</p>
          <button
            onClick={() => router.push("/tech-explorer")}
            className="text-primary hover:underline"
          >
            Return to Tech Explorer
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <div className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-3 space-y-4">
          <button
            onClick={() => router.back()}
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Tech Explorer
          </button>

          {/* Technology Selector Pills */}
          <div className="pb-2">
            <div className="text-xs font-medium text-muted-foreground mb-2">
              SWITCH TECHNOLOGY
            </div>
            <div className="flex flex-wrap gap-2">
              {[
                { id: "upi", name: "UPI", icon: "💳" },
                { id: "tejas", name: "Tejas Mk2", icon: "✈️" },
                { id: "gaganyaan", name: "Gaganyaan", icon: "🚀" },
                { id: "ola-battery", name: "Ola Battery", icon: "🔋" },
              ].map((tech) => (
                <button
                  key={tech.id}
                  onClick={() => router.push(`/technology/${tech.id}`)}
                  className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border text-sm font-medium transition-all ${(params.id || "upi") === tech.id
                      ? 'bg-primary text-primary-foreground border-primary'
                      : 'bg-background border-border hover:bg-muted hover:border-primary/50'
                    }`}
                >
                  <span>{tech.icon}</span>
                  <span>{tech.name}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-6 space-y-6">
        {/* Header Summary */}
        <TechHeader
          metadata={metadata}
          onWatchToggle={handleWatchToggle}
        />

        {/* TRL Progression Tracker */}
        <TRLProgressionTracker
          trlHistory={trlHistory}
          onTRLClick={handleTRLClick}
          highlightedEvidenceIds={highlightedEvidenceIds}
        />

        {/* Evidence Timeline */}
        <EvidenceTimeline
          techId={params.id}
          onEvidenceHighlight={handleEvidenceHighlight}
          highlightedEvidenceIds={highlightedEvidenceIds}
        />

        {/* Charts Area */}
        {signals && sCurveData && hypeCurveData && (
          <ChartsArea
            signals={signals}
            sCurveData={sCurveData}
            hypeCurveData={hypeCurveData}
          />
        )}

        {/* Knowledge Graph Viewer */}
        {knowledgeGraph && (
          <KnowledgeGraphViewer
            graph={knowledgeGraph}
            techId={params.id}
          />
        )}

        {/* Forecast Controls */}
        {forecastModel && (
          <ForecastControls
            model={forecastModel}
            onForecastRun={handleForecastRun}
          />
        )}

        {/* Source List */}
        <SourceList
          sources={sources}
          selectedSourceIds={selectedSourceIds}
          highlightedEvidenceIds={highlightedEvidenceIds}
          onSourceSelect={handleSourceSelect}
        />

        {/* Notes & Collaboration */}
        <NotesCollaboration
          comments={comments}
          techId={params.id}
        />

        {/* Export Panel */}
        <ExportPanel
          techId={params.id}
          techName={metadata.name}
        />
      </div>
    </div>
  );
}