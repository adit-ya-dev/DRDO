
"use client";

import { useState } from "react";
import {
  KnowledgeGraph,
  KnowledgeGraphNode,
  KnowledgeGraphEdge,
} from "@/types/tech-detail"; // Assuming these types exist
import {
  Maximize2,
  Minimize2,
  Search,
  Filter,
  Info,
  Cpu,
  Building2,
  User,
  Wallet,
  Landmark,
  FileText,
  Zap,
  Globe,
  GanttChart,
  Target,
  Shield,
  BookOpen,
} from "lucide-react";

interface KnowledgeGraphViewerProps {
  // We will ignore the graph prop since we are hardcoding the data
  // graph: KnowledgeGraph; 
  techId: string;
}

// --- HARDCODED DATA DEFINITIONS (Based on user input) ---

// Define all the new and existing node types
const ALL_NODE_TYPES = [
  "organization", // Replaces "company", "author", "funder", "institution" for simplicity
  "concept",
  "technology", // BESS, LIB
  "application",
  "challenge",
  "policy",
  "other",
];

// Map node labels to placeholder IDs
const nodeMap: Record<string, string> = {};
const generateId = (label: string) => {
  const id = label.toLowerCase().replace(/[^a-z0-9]+/g, "_");
  nodeMap[label] = id;
  return id;
};

// 1. Define all nodes (Entities)
const hardcodedNodes: KnowledgeGraphNode[] = [
  // Organizations
  { id: generateId("OMI"), label: "OMI (Ola Mobility Institute)", type: "organization", color: "#6366f1", description: "Think-tank focused on mobility." },
  { id: generateId("JMK Research & Analytics"), label: "JMK Research & Analytics", type: "organization", color: "#6366f1", description: "Market research firm." },
  { id: generateId("McKinsey & Company"), label: "McKinsey & Company", type: "organization", color: "#6366f1", description: "Global management consulting firm." },
  { id: generateId("EY & ASSOCHAM"), label: "EY & ASSOCHAM", type: "organization", color: "#6366f1", description: "Consulting firm and industry association." },
  { id: generateId("WEF"), label: "WEF (World Economic Forum)", type: "organization", color: "#6366f1", description: "International organization for public-private cooperation." },
  { id: generateId("Global Battery Alliance"), label: "Global Battery Alliance", type: "organization", color: "#6366f1", description: "A collaborative platform for a sustainable battery value chain." },
  { id: generateId("Tata Power-DDL"), label: "Tata Power-DDL", type: "organization", color: "#6366f1", description: "Indian power utility." },
  { id: generateId("BSES Rajdhani"), label: "BSES Rajdhani", type: "organization", color: "#6366f1", description: "Indian power utility." },
  { id: generateId("Vattenfall"), label: "Vattenfall", type: "organization", color: "#6366f1", description: "European energy company." },
  { id: generateId("BMW"), label: "BMW", type: "organization", color: "#6366f1", description: "Automotive manufacturer." },
  { id: generateId("Bosch"), label: "Bosch", type: "organization", color: "#6366f1", description: "Global technology supplier." },
  { id: generateId("Renault"), label: "Renault", type: "organization", color: "#6366f1", description: "Automotive manufacturer." },
  { id: generateId("Connected Energy"), label: "Connected Energy", type: "organization", color: "#6366f1", description: "Second-life battery system provider." },

  // Technologies/Concepts
  { id: generateId("Second-Life Batteries"), label: "Second-Life Batteries (SLB)", type: "concept", color: "#a855f7", description: "Used EV batteries repurposed for other applications." },
  { id: generateId("BESS"), label: "Battery Energy Storage System (BESS)", type: "technology", color: "#0ea5e9", description: "Large-scale energy storage." },
  { id: generateId("Lithium-Ion Batteries"), label: "Lithium-Ion Batteries (LIB)", type: "technology", color: "#0ea5e9", description: "Primary battery chemistry used in EVs." },
  { id: generateId("Urban Mining"), label: "Urban Mining", type: "concept", color: "#a855f7", description: "Recycling of materials from waste products." },
  { id: generateId("Battery Passport"), label: "Battery Passport", type: "concept", color: "#a855f7", description: "Digital record of a battery's lifecycle data." },
  { id: generateId("BaaS"), label: "Battery-as-a-Service (BaaS)", type: "concept", color: "#a855f7", description: "Subscription model for battery ownership." },
  { id: generateId("P2P Electricity Trading"), label: "P2P Electricity Trading", type: "concept", color: "#a855f7", description: "Direct trading of power between consumers/prosumers." },

  // Applications
  { id: generateId("Renewable Energy Storage"), label: "Renewable Energy Storage", type: "application", color: "#22c55e", description: "Storing power from solar/wind." },
  { id: generateId("Grid Stability"), label: "Grid Stability", type: "application", color: "#22c55e", description: "Balancing power supply and demand on the grid." },
  { id: generateId("EV Charging"), label: "EV Charging", type: "application", color: "#22c55e", description: "Buffer storage for fast EV charging." },
  { id: generateId("Electricity Trading"), label: "Electricity Trading", type: "application", color: "#22c55e", description: "Monetizing stored energy." },

  // Challenges
  { id: generateId("Standardisation of Battery Packs"), label: "Standardisation of Battery Packs", type: "challenge", color: "#ef4444", description: "Lack of common design across manufacturers." },
  { id: generateId("Unskilled Labor"), label: "Unskilled Labor", type: "challenge", color: "#ef4444", description: "Difficulty in safely handling/repurposing batteries." },
  { id: generateId("Economic Uncertainty"), label: "Economic Uncertainty", type: "challenge", color: "#ef4444", description: "Uncertainty in residual value and market price." },
  { id: generateId("Safety Issues"), label: "Safety Issues", type: "challenge", color: "#ef4444", description: "Thermal runaway and fire risks." },

  // Policies
  { id: generateId("EU Regulatory Framework"), label: "EU Regulatory Framework (2020)", type: "policy", color: "#f97316", description: "Comprehensive new rules for batteries." },
  { id: generateId("China Interim Measures"), label: "China Interim Measures", type: "policy", color: "#f97316", description: "Regulations on the recycling and reuse of EV batteries." },
  { id: generateId("NY Rechargeable Battery Recycling Act"), label: "NY Rechargeable Battery Recycling Act (2010)", type: "policy", color: "#f97316", description: "Early US state recycling law." },
  { id: generateId("California AB 2832"), label: "California AB 2832", type: "policy", color: "#f97316", description: "State-level legislation on battery management." },
  { id: generateId("Odisha/Punjab/Meghalaya State Policies"), label: "Odisha/Punjab/Meghalaya State Policies", type: "policy", color: "#f97316", description: "Indian state-level EV/battery policies." },

  // Other
  { id: generateId("EV End-of-Life Management"), label: "EV End-of-Life Management", type: "other", color: "#6b7280", description: "Process for handling retired EV components." },
  { id: generateId("Circular Economy"), label: "Circular Economy", type: "other", color: "#6b7280", description: "Economic model focusing on reuse and recycling." },
  { id: generateId("COP26 Goals"), label: "COP26 Goals", type: "other", color: "#6b7280", description: "International climate change targets." },
];


// 2. Define representative edges (Relationships) - HANDCRAFTED
const hardcodedEdges: KnowledgeGraphEdge[] = [
  // SLB is the central theme
  { source: nodeMap["Second-Life Batteries"], target: nodeMap["BESS"], type: "enables" },
  { source: nodeMap["Second-Life Batteries"], target: nodeMap["Renewable Energy Storage"], type: "used_in" },
  { source: nodeMap["Second-Life Batteries"], target: nodeMap["Grid Stability"], type: "supports" },
  { source: nodeMap["Second-Life Batteries"], target: nodeMap["Safety Issues"], type: "faces_challenge" },
  { source: nodeMap["Second-Life Batteries"], target: nodeMap["Standardisation of Battery Packs"], type: "impeded_by" },

  // Organizations
  { source: nodeMap["BMW"], target: nodeMap["Second-Life Batteries"], type: "manufacturer_of_source" },
  { source: nodeMap["Renault"], target: nodeMap["Second-Life Batteries"], type: "manufacturer_of_source" },
  { source: nodeMap["Connected Energy"], target: nodeMap["Second-Life Batteries"], type: "specializes_in" },
  { source: nodeMap["Tata Power-DDL"], target: nodeMap["Grid Stability"], type: "applies_to" },
  { source: nodeMap["Global Battery Alliance"], target: nodeMap["Battery Passport"], type: "drives" },

  // Concepts/Other
  { source: nodeMap["Urban Mining"], target: nodeMap["EV End-of-Life Management"], type: "part_of" },
  { source: nodeMap["Circular Economy"], target: nodeMap["COP26 Goals"], type: "supports" },
  { source: nodeMap["EU Regulatory Framework"], target: nodeMap["Battery Passport"], type: "mandates" },
  { source: nodeMap["BaaS"], target: nodeMap["EV End-of-Life Management"], type: "simplifies" },
];

const hardcodedGraph: KnowledgeGraph = {
  nodes: hardcodedNodes,
  edges: hardcodedEdges,
  centerNodeId: nodeMap["Second-Life Batteries"],
};


// --- COMPONENT IMPLEMENTATION ---

export default function KnowledgeGraphViewer({
  techId,
}: KnowledgeGraphViewerProps) {
  const graph: KnowledgeGraph = hardcodedGraph; // Use the hardcoded data

  const [isExpanded, setIsExpanded] = useState(false);
  const [selectedNode, setSelectedNode] = useState<KnowledgeGraphNode | null>(
    null
  );
  const [searchQuery, setSearchQuery] = useState("");

  // Initialize with all new types
  const [selectedTypes, setSelectedTypes] = useState<string[]>(ALL_NODE_TYPES);

  // --- SVG icon replacements (UPDATED) ---
  const getNodeIcon = (type: string): JSX.Element => {
    const iconClass = "h-6 w-6";
    switch (type) {
      case "organization":
        return <Building2 className={iconClass} />;
      case "technology":
      case "concept":
        return <Cpu className={iconClass} />;
      case "application":
        return <Target className={iconClass} />;
      case "challenge":
        return <Shield className={iconClass} />;
      case "policy":
        return <Landmark className={iconClass} />;
      case "other":
        return <GanttChart className={iconClass} />;
      // Fallback for types not explicitly defined in ALL_NODE_TYPES, if needed
      default:
        return <FileText className={iconClass} />;
    }
  };

  const getNodeTypeName = (type: string) => {
    const names: Record<string, string> = {
      organization: "Organization",
      concept: "Concept/Topic",
      technology: "Technology",
      application: "Application",
      challenge: "Challenge",
      policy: "Policy/Regulation",
      other: "Other Context",
    };
    return names[type] || type;
  };

  // --- Relationship Labels (UPDATED) ---
  const getRelationshipLabel = (type: string) => {
    const labels: Record<string, string> = {
      enables: "Enables",
      used_in: "Used In",
      supports: "Supports",
      faces_challenge: "Faces Challenge",
      impeded_by: "Impeded By",
      manufacturer_of_source: "Source Manufacturer",
      specializes_in: "Specializes In",
      applies_to: "Applies To",
      drives: "Drives Initiative",
      part_of: "Is Part Of",
      mandates: "Mandates",
      simplifies: "Simplifies",
      // Default placeholder from original code
      cites: "Cites",
      funds: "Funds",
      collaborates: "Collaborates with",
      develops: "Develops",
      related: "Related to",
    };
    return labels[type] || type.replace(/_/g, " ");
  };

  // --- Filtering and Relationship Logic (Unchanged) ---
  const filteredNodes = graph.nodes.filter((node) => {
    const matchesType = selectedTypes.includes(node.type);
    const matchesSearch =
      searchQuery === "" ||
      node.label.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesType && matchesSearch;
  });

  const getNodeRelationships = (nodeId: string) => {
    return graph.edges.filter(
      (edge) => edge.source === nodeId || edge.target === nodeId
    );
  };

  const toggleTypeFilter = (type: string) => {
    if (selectedTypes.includes(type)) {
      setSelectedTypes(selectedTypes.filter((t) => t !== type));
    } else {
      setSelectedTypes([...selectedTypes, type]);
    }
  };

  // Group nodes by type
  const nodesByType = filteredNodes.reduce((acc, node) => {
    if (!acc[node.type]) {
      acc[node.type] = [];
    }
    acc[node.type].push(node);
    return acc;
  }, {} as Record<string, KnowledgeGraphNode[]>);

  // --- JSX Rendering (Updated to use new type definitions and the hardcoded graph) ---
  return (
    <div
      className={`bg-card border border-border rounded-lg transition-all ${isExpanded ? "fixed inset-4 z-50" : "p-6"
        }`}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-semibold text-foreground mb-1">
            Knowledge Graph
          </h2>
          <p className="text-sm text-muted-foreground">
            Interconnected ecosystem of organizations, concepts, and applications extracted from the document on Second-Life Batteries.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="p-2 rounded-md border border-border bg-background hover:bg-muted transition-colors"
            title={isExpanded ? "Collapse" : "Expand"}
          >
            {isExpanded ? (
              <Minimize2 className="h-4 w-4" />
            ) : (
              <Maximize2 className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      {/* Controls */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        {/* Search */}
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search nodes..."
            className="w-full pl-10 pr-4 py-2 bg-background border border-border rounded-md text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        {/* Type Filters - UPDATED */}
        <div className="flex flex-wrap items-center gap-2">
          <Filter className="h-4 w-4 text-muted-foreground" />
          {ALL_NODE_TYPES.map(
            (type) => (
              <button
                key={type}
                onClick={() => toggleTypeFilter(type)}
                className={`px-3 py-1 rounded-md text-xs font-medium border transition-colors ${selectedTypes.includes(type)
                  ? "bg-primary/10 text-primary border-primary/20"
                  : "bg-background border-border text-muted-foreground hover:bg-muted"
                  }`}
              >
                <span className="inline-flex items-center mr-1">
                  {getNodeIcon(type)}
                </span>
                {getNodeTypeName(type)}
              </button>
            )
          )}
        </div>
      </div>

      {/* Graph Visualization */}
      <div
        className={`${isExpanded ? "h-[calc(100vh-250px)]" : "h-[500px]"
          } overflow-y-auto`}
      >
        {/* Center Node */}
        <div className="mb-6">
          {graph.nodes
            .filter((node) => node.id === graph.centerNodeId)
            .map((node) => (
              <div
                key={node.id}
                className="flex items-center justify-center p-6 bg-primary/10 border-2 border-primary rounded-lg"
              >
                <div className="text-center">
                  <div className="text-4xl mb-2 inline-flex items-center justify-center">
                    <span className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-primary/10">
                      {getNodeIcon(node.type)}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-foreground mb-1">
                    {node.label}
                  </h3>
                  {node.description && (
                    <p className="text-sm text-muted-foreground">
                      {node.description}
                    </p>
                  )}
                </div>
              </div>
            ))}
        </div>

        {/* Connected Nodes */}
        <div className="space-y-6">
          {Object.entries(nodesByType).map(([type, nodes]) => {
            // Filter out the center node if it's in the 'concept' or 'technology' category
            const displayNodes =
              type === hardcodedGraph.nodes.find(n => n.id === hardcodedGraph.centerNodeId)?.type
                ? nodes.filter((n) => n.id !== graph.centerNodeId)
                : nodes;

            if (displayNodes.length === 0) return null;

            return (
              <div key={type}>
                <h3 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
                  <span className="text-xl">{getNodeIcon(type)}</span>
                  {getNodeTypeName(type)}s ({displayNodes.length})
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                  {displayNodes.map((node) => {
                    const isSelected = selectedNode?.id === node.id;
                    const relationships = getNodeRelationships(node.id);

                    return (
                      <button
                        key={node.id}
                        onClick={() =>
                          setSelectedNode(isSelected ? null : node)
                        }
                        className={`text-left p-4 rounded-lg border transition-all ${isSelected
                          ? "bg-primary/10 border-primary ring-2 ring-primary/30"
                          : "bg-card border-border hover:border-muted-foreground/30 hover:bg-muted/50"
                          }`}
                      >
                        <div className="flex items-start gap-3">
                          <div
                            className="flex items-center justify-center w-10 h-10 rounded-full border-2 flex-shrink-0"
                            style={{
                              // Use the color defined in the hardcoded data
                              borderColor: node.color,
                              backgroundColor: `${node.color}20`,
                            }}
                          >
                            {/* node type icon */}
                            {getNodeIcon(node.type)}
                          </div>

                          <div className="flex-1 min-w-0">
                            <h4 className="font-semibold text-foreground text-sm mb-1 truncate">
                              {node.label}
                            </h4>

                            {node.description && (
                              <p className="text-xs text-muted-foreground line-clamp-2 mb-2">
                                {node.description}
                              </p>
                            )}

                            <div className="flex items-center gap-2 text-xs text-muted-foreground">
                              <span>{relationships.length} connections</span>
                            </div>
                          </div>
                        </div>

                        {isSelected && relationships.length > 0 && (
                          <div className="mt-3 pt-3 border-t border-border space-y-1">
                            {relationships.slice(0, 5).map((rel, idx) => {
                              const otherNodeId =
                                rel.source === node.id
                                  ? rel.target
                                  : rel.source;
                              const otherNode = graph.nodes.find(
                                (n) => n.id === otherNodeId
                              );

                              return (
                                <div
                                  key={idx}
                                  className="flex items-center gap-2 text-xs"
                                >
                                  <span className="text-muted-foreground">
                                    {getRelationshipLabel(rel.type)}
                                  </span>
                                  <span className="text-foreground font-medium truncate">
                                    {otherNode?.label}
                                  </span>
                                </div>
                              );
                            })}

                            {relationships.length > 5 && (
                              <div className="text-xs text-muted-foreground">
                                +{relationships.length - 5} more
                              </div>
                            )}
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {filteredNodes.length === 0 && (
          <div className="flex flex-col items-center justify-center h-64 text-center">
            <div className="text-4xl mb-2">🔍</div>
            <p className="text-muted-foreground">
              No nodes match your filters
            </p>
          </div>
        )}
      </div>

      {/* Stats */}
      <div className="mt-6 pt-6 border-t border-border">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-foreground">
              {graph.nodes.length}
            </div>
            <div className="text-xs text-muted-foreground">Total Nodes</div>
          </div>

          <div className="text-center">
            <div className="text-2xl font-bold text-foreground">
              {graph.edges.length}
            </div>
            <div className="text-xs text-muted-foreground">Connections</div>
          </div>

          <div className="text-center">
            <div className="text-2xl font-bold text-foreground">
              {graph.nodes.filter((n) => n.type === "organization").length}
            </div>
            <div className="text-xs text-muted-foreground">Organizations</div>
          </div>

          <div className="text-center">
            <div className="text-2xl font-bold text-foreground">
              {graph.nodes.filter((n) => n.type === "policy").length}
            </div>
            <div className="text-xs text-muted-foreground">Policies</div>
          </div>
        </div>
      </div>

      {/* Info Note */}
      <div className="mt-4 flex items-start gap-2 p-3 bg-muted/50 rounded-lg">
        <Info className="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
        <p className="text-xs text-muted-foreground">
          Click on any node to view its connections and relationships. The
          knowledge graph is now initialized with hardcoded data for Second-Life EV Batteries, capturing key organizations, concepts, and policy frameworks.
        </p>
      </div>
    </div>
  );
}
