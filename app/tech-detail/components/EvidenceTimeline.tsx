"use client";
import { useState, useEffect, useRef } from "react";
import {
  FileText,
  Lightbulb,
  Users,
  DollarSign,
  Award,
  Newspaper,
  Scale,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Filter,
  ZoomIn,
  ZoomOut,
  Zap,
  Factory,
  BatteryCharging,
  Bike,
  ScrollText,
  BadgeCheck,
} from "lucide-react";

import { TimelineEvent } from "@/types/tech-detail";

interface EvidenceTimelineProps {
  techId: string;
  onEvidenceHighlight: (evidenceIds: string[]) => void;
  highlightedEvidenceIds: string[];
}

// Define custom event types for Ola Electric timeline
const EVENT_TYPES = [
  "founding",
  "production",
  "investment",
  "project",
  "funding",
  "launch",
  "software",
  "milestone",
  "certification",
] as const;

type EventType = typeof EVENT_TYPES[number];

export default function EvidenceTimeline({
  techId,
  onEvidenceHighlight,
  highlightedEvidenceIds,
}: EvidenceTimelineProps) {
  const [events] = useState<TimelineEvent[]>([
    {
      id: "evt-001",
      type: "founding" as const,
      title: "Ola Electric Founded",
      date: "2017-01-01",
      description: "Ola Electric founded as a spin-off from Ola Cabs, focusing on electric two-wheelers and core EV technologies (software, electronics, motors, batteries).",
      confidence: "high",
      impactScore: 90,
      organization: "Ola Electric",
      country: "India",
      tags: ["founding", "EV", "two-wheelers"],
    },
    {
      id: "evt-002",
      type: "production" as const,
      title: "Production Begins at Ola Futurefactory",
      date: "2021-01-01",
      description: "Production starts at Ola Futurefactory in Tamil Nadu (world's largest two-wheeler EV plant). First EV deliveries of S1 series scooters.",
      confidence: "high",
      impactScore: 85,
      organization: "Ola Electric",
      country: "India",
      tags: ["production", "factory", "scooters"],
    },
    {
      id: "evt-003",
      type: "investment" as const,
      title: "Investment in StoreDot & Battery Innovation Center",
      date: "2022-01-01",
      description: "Strategic investment in StoreDot for XFC battery tech. Announcement of $500M Battery Innovation Center in Bengaluru (Asia's largest cell R&D). Unveils indigenous NMC 2170 cell prototype.",
      confidence: "high",
      impactScore: 88,
      organization: "Ola Electric / StoreDot",
      country: "India / Israel",
      tags: ["investment", "battery", "R&D"],
    },
    {
      id: "evt-004",
      type: "project" as const,
      title: "Ola Gigafactory Groundbreaking",
      date: "2023-01-01",
      description: "Groundbreaking for lithium-ion cell Gigafactory. Phase 1 targets 5 GWh capacity.",
      confidence: "high",
      impactScore: 82,
      organization: "Ola Electric",
      country: "India",
      tags: ["factory", "cell-production", "gigafactory"],
    },
    {
      id: "evt-005",
      type: "project" as const,
      title: "Gigafactory Phase 1a Completed",
      date: "2024-03-01",
      description: "Phase 1a completed with 1.4 GWh capacity.",
      confidence: "high",
      impactScore: 80,
      organization: "Ola Electric",
      country: "India",
      tags: ["gigafactory", "capacity"],
    },
    {
      id: "evt-006",
      type: "funding" as const,
      title: "Ola Electric IPO",
      date: "2024-08-01",
      description: "IPO raises ₹5,500 crore for R&D, Gigafactory expansion, and debt repayment.",
      confidence: "high",
      impactScore: 92,
      organization: "Ola Electric",
      country: "India",
      tags: ["funding", "IPO"],
    },
    {
      id: "evt-007",
      type: "launch" as const,
      title: "Sankalp 2024: Roadster Series Unveiled",
      date: "2024-08-15",
      description: "Unveils Roadster electric motorcycle series (X, standard, Pro). Krutrim AI integration in MoveOS 5. Teases Gen-3 platform and 4680 Bharat Cell.",
      confidence: "high",
      impactScore: 90,
      organization: "Ola Electric",
      country: "India",
      tags: ["motorcycle", "AI", "cell"],
    },
    {
      id: "evt-008",
      type: "software" as const,
      title: "MoveOS 5 Mass Rollout",
      date: "2025-07-01",
      description: "Mass rollout of MoveOS 5 (50+ features: AI via Krutrim, Road Trip Mode, improved battery management).",
      confidence: "high",
      impactScore: 85,
      organization: "Ola Electric",
      country: "India",
      tags: ["software", "OTA", "features"],
    },
    {
      id: "evt-009",
      type: "launch" as const,
      title: "Sankalp 2025: India Inside Vision",
      date: "2025-08-15",
      description: "Unveils 'India Inside' vision. Launches S1 Pro+ and Roadster X+ with 4680 Bharat Cell. Rare-earth-free ferrite motor. MoveOS 6 with advanced AI. Debuts S1 Pro Sport.",
      confidence: "high",
      impactScore: 95,
      organization: "Ola Electric",
      country: "India",
      tags: ["vision", "cell", "motor", "software"],
    },
    {
      id: "evt-010",
      type: "milestone" as const,
      title: "1 Million Vehicle Production Milestone",
      date: "2025-09-01",
      description: "Reaches 1 million vehicles produced at Futurefactory. Launches 4680 cell-integrated models.",
      confidence: "high",
      impactScore: 92,
      organization: "Ola Electric",
      country: "India",
      tags: ["milestone", "production"],
    },
    {
      id: "evt-011",
      type: "certification" as const,
      title: "Ferrite Motor Certification",
      date: "2025-10-01",
      description: "Government certification for in-house rare-earth-free ferrite motor.",
      confidence: "high",
      impactScore: 88,
      organization: "Ola Electric",
      country: "India",
      tags: ["motor", "certification", "indigenous"],
    },
    {
      id: "evt-012",
      type: "launch" as const,
      title: "Ola Shakti BESS Launch",
      date: "2025-10-16",
      description: "Entry into BESS market with Ola Shakti residential energy storage using 4680 Bharat Cell.",
      confidence: "high",
      impactScore: 86,
      organization: "Ola Electric",
      country: "India",
      tags: ["BESS", "energy-storage"],
    },
  ]);

  const [filteredEvents, setFilteredEvents] = useState<TimelineEvent[]>(events);
  const [selectedTypes, setSelectedTypes] = useState<EventType[]>(EVENT_TYPES);
  const [hoveredEvent, setHoveredEvent] = useState<string | null>(null);
  const [zoomLevel, setZoomLevel] = useState(1);
  const timelineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const filtered = events.filter((event) =>
      selectedTypes.includes(event.type as EventType)
    );
    setFilteredEvents(filtered);
  }, [selectedTypes, events]);

  const getEventIcon = (type: EventType) => {
    const iconClass = "h-4 w-4";
    switch (type) {
      case "founding":
        return <Users className={iconClass} />;
      case "production":
      case "project":
        return <Factory className={iconClass} />;
      case "investment":
      case "funding":
        return <DollarSign className={iconClass} />;
      case "launch":
        return <Bike className={iconClass} />;
      case "milestone":
        return <Award className={iconClass} />;
      case "software":
        return <ScrollText className={iconClass} />;
      case "certification":
        return <BadgeCheck className={iconClass} />;
      default:
        return <Zap className={iconClass} />;
    }
  };

  const getEventColor = (type: EventType) => {
    switch (type) {
      case "founding":
        return "bg-green-500/20 border-green-500 text-green-400";
      case "production":
      case "project":
        return "bg-indigo-500/20 border-indigo-500 text-indigo-400";
      case "investment":
      case "funding":
        return "bg-emerald-500/20 border-emerald-500 text-emerald-400";
      case "launch":
        return "bg-yellow-500/20 border-yellow-500 text-yellow-400";
      case "milestone":
        return "bg-purple-500/20 border-purple-500 text-purple-400";
      case "software":
        return "bg-cyan-500/20 border-cyan-500 text-cyan-400";
      case "certification":
        return "bg-red-500/20 border-red-500 text-red-400";
      default:
        return "bg-muted border-border text-muted-foreground";
    }
  };

  const toggleTypeFilter = (type: EventType) => {
    setSelectedTypes(prev =>
      prev.includes(type)
        ? prev.filter(t => t !== type)
        : [...prev, type]
    );
  };

  const handleEventClick = (event: TimelineEvent) => {
    onEvidenceHighlight([event.id]);
  };

  const handleZoomIn = () => {
    setZoomLevel(prev => Math.min(prev + 0.2, 2));
  };

  const handleZoomOut = () => {
    setZoomLevel(prev => Math.max(prev - 0.2, 0.5));
  };

  const scrollTimeline = (direction: "left" | "right") => {
    if (timelineRef.current) {
      const scrollAmount = 300;
      timelineRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  const groupedEvents = filteredEvents.reduce((acc, event) => {
    const year = new Date(event.date).getFullYear().toString();
    if (!acc[year]) acc[year] = [];
    acc[year].push(event);
    return acc;
  }, {} as Record<string, TimelineEvent[]>);

  const years = Object.keys(groupedEvents).sort();

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-semibold text-foreground mb-1">Evidence Timeline</h2>
          <p className="text-sm text-muted-foreground">
            Click on events to view source details and evidence links
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={handleZoomOut} className="p-2 rounded-md border border-border hover:bg-muted transition-colors" title="Zoom Out">
            <ZoomOut className="h-4 w-4" />
          </button>
          <button onClick={handleZoomIn} className="p-2 rounded-md border border-border hover:bg-muted transition-colors" title="Zoom In">
            <ZoomIn className="h-4 w-4" />
          </button>
          <button onClick={() => scrollTimeline("left")} className="p-2 rounded-md border border-border hover:bg-muted transition-colors">
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button onClick={() => scrollTimeline("right")} className="p-2 rounded-md border border-border hover:bg-muted transition-colors">
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Type Filters */}
      <div className="flex flex-wrap items-center gap-3 mb-6">
        <div className="flex items-center gap-2">
          <Filter className="h-4 w-4 text-muted-foreground" />
          <span className="text-sm text-muted-foreground">Filter by type:</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {EVENT_TYPES.map((type) => (
            <button
              key={type}
              onClick={() => toggleTypeFilter(type)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium border transition-all ${selectedTypes.includes(type)
                  ? getEventColor(type)
                  : "bg-background border-border text-muted-foreground hover:bg-muted"
                }`}
            >
              {getEventIcon(type)}
              <span className="capitalize">{type}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Timeline */}
      <div className="relative">
        <div ref={timelineRef} className="overflow-x-auto pb-4" style={{ scrollbarWidth: "thin" }}>
          <div
            className="relative min-w-max"
            style={{
              transform: `scaleX(${zoomLevel})`,
              transformOrigin: "left",
            }}
          >
            {/* Timeline Line */}
            <div className="absolute top-8 left-0 right-0 h-0.5 bg-border" />

            {/* Year Sections */}
            <div className="flex gap-8">
              {years.map((year) => (
                <div key={year} className="relative min-w-[220px]">
                  {/* Year Label */}
                  <div className="mb-4">
                    <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-3 py-1 rounded-full border border-primary/20">
                      <span className="text-sm font-semibold">{year}</span>
                      <span className="text-xs text-muted-foreground">({groupedEvents[year].length})</span>
                    </div>
                  </div>

                  {/* Events */}
                  <div className="space-y-4 pt-4">
                    {groupedEvents[year].map((event, eventIndex) => {
                      const isHighlighted = highlightedEvidenceIds.includes(event.id);
                      const isHovered = hoveredEvent === event.id;

                      return (
                        <div
                          key={event.id}
                          className="relative"
                          style={{ marginLeft: `${eventIndex * 12}px` }}
                        >
                          {/* Connection Line */}
                          <div className="absolute -top-4 left-6 w-0.5 h-4 bg-border" />

                          {/* Event Card */}
                          <button
                            onClick={() => handleEventClick(event)}
                            onMouseEnter={() => setHoveredEvent(event.id)}
                            onMouseLeave={() => setHoveredEvent(null)}
                            className={`relative block w-full text-left p-4 rounded-lg border transition-all ${isHighlighted
                                ? "ring-2 ring-primary bg-primary/5"
                                : isHovered
                                  ? "bg-muted border-muted-foreground/30"
                                  : "bg-card border-border hover:border-muted-foreground/30"
                              }`}
                          >
                            {/* Icon Badge */}
                            <div className={`inline-flex items-center justify-center w-9 h-9 rounded-full border mb-3 ${getEventColor(event.type as EventType)}`}>
                              {getEventIcon(event.type as EventType)}
                            </div>

                            {/* Content */}
                            <div>
                              <div className="text-xs text-muted-foreground mb-1">
                                {new Date(event.date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                              </div>
                              <h4 className="text-sm font-medium text-foreground mb-1 line-clamp-2">
                                {event.title}
                              </h4>
                              {event.organization && (
                                <p className="text-xs text-muted-foreground mb-2">{event.organization}</p>
                              )}
                              <div className="mt-3 flex items-center gap-2">
                                <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden">
                                  <div
                                    className="h-full bg-primary rounded-full transition-all"
                                    style={{ width: `${event.impactScore}%` }}
                                  />
                                </div>
                                <span className="text-xs text-muted-foreground">{event.impactScore}</span>
                              </div>
                            </div>

                            {/* Hover Preview */}
                            {isHovered && (
                              <div className="absolute bottom-full left-0 mb-2 w-96 bg-popover border border-border rounded-lg shadow-lg p-4 z-50">
                                <div className="flex items-start gap-3 mb-3">
                                  <div className={`flex items-center justify-center w-10 h-10 rounded-full border ${getEventColor(event.type as EventType)}`}>
                                    {getEventIcon(event.type as EventType)}
                                  </div>
                                  <div className="flex-1 min-w-0">
                                    <h4 className="font-semibold text-foreground mb-1">{event.title}</h4>
                                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                      <span>{event.organization}</span>
                                      {event.country && (
                                        <>
                                          <span>•</span>
                                          <span>{event.country}</span>
                                        </>
                                      )}
                                    </div>
                                  </div>
                                </div>
                                <p className="text-sm text-muted-foreground mb-3">{event.description}</p>
                                <div className="flex flex-wrap gap-1">
                                  {event.tags.map((tag) => (
                                    <span key={tag} className="px-2 py-0.5 text-xs bg-muted text-muted-foreground rounded">
                                      {tag}
                                    </span>
                                  ))}
                                </div>
                              </div>
                            )}
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="mt-6 pt-6 border-t border-border">
        <div className="flex items-center gap-4 text-xs text-muted-foreground">
          <span className="font-medium">Impact Score:</span>
          <span>0-30: Low</span>
          <span>30-70: Medium</span>
          <span>70-100: High</span>
        </div>
      </div>
    </div>
  );
}