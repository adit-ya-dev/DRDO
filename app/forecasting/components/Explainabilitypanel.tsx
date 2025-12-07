"use client";

import { useState } from "react";
import {
  HelpCircle,
  TrendingUp,
  AlertTriangle,
  Info,
  ChevronDown,
  ChevronUp,
  BarChart3,
  PieChart,
  Activity,
  Brain,
  Lightbulb,
  FileText,
} from "lucide-react";

interface FeatureContribution {
  feature: string;
  importance: number;
  impact: "positive" | "negative" | "neutral";
  description: string;
  examples: string[];
}

interface DecisionPath {
  step: number;
  condition: string;
  outcome: string;
  confidence: number;
}

interface CounterfactualScenario {
  id: string;
  title: string;
  description: string;
  change: string;
  predictedOutcome: string;
  probability: number;
}

interface ExplainabilityPanelProps {
  modelName: string;
  prediction: string;
  confidence: number;
}

export default function ExplainabilityPanel({
  modelName,
  prediction,
  confidence,
}: ExplainabilityPanelProps) {
  const [activeTab, setActiveTab] = useState<
    "features" | "path" | "scenarios" | "assumptions"
  >("features");
  const [expandedFeature, setExpandedFeature] = useState<string | null>(null);

  // Mock data - in production, this would come from your ML model's explainability module
  const featureContributions: FeatureContribution[] = [
    {
      feature: "Patent Filing Rate",
      importance: 0.35,
      impact: "positive",
      description:
        "Strong increase in patent filings indicates active innovation and R&D investment",
      examples: [
        "245% increase in quantum computing patents (2020-2024)",
        "Major tech companies filing defensive patents",
        "Academic institutions contributing 40% of patents",
      ],
    },
    {
      feature: "Research Publication Velocity",
      importance: 0.28,
      impact: "positive",
      description:
        "Rapid growth in peer-reviewed publications signals theoretical advances",
      examples: [
        "1,200+ papers published in 2024 alone",
        "Breakthrough algorithms for error correction",
        "Collaborative research between 50+ institutions",
      ],
    },
    {
      feature: "Venture Capital Investment",
      importance: 0.22,
      impact: "positive",
      description: "Growing VC interest indicates market confidence and commercial potential",
      examples: [
        "$2.3B invested in quantum startups in 2024",
        "Notable investments from Sequoia, a16z",
        "Average Series A size: $45M",
      ],
    },
    {
      feature: "Technical Barriers",
      importance: 0.18,
      impact: "negative",
      description: "Remaining technical challenges may slow adoption timeline",
      examples: [
        "Qubit coherence time limitations",
        "Error correction complexity",
        "Cryogenic cooling requirements",
      ],
    },
    {
      feature: "Regulatory Environment",
      importance: 0.15,
      impact: "neutral",
      description: "Policy landscape is evolving but not yet fully defined",
      examples: [
        "NIST standardization efforts ongoing",
        "Export control considerations",
        "International cooperation frameworks in development",
      ],
    },
  ];

  const decisionPath: DecisionPath[] = [
    {
      step: 1,
      condition: "Patent filing rate > 200% increase",
      outcome: "High innovation signal detected",
      confidence: 0.92,
    },
    {
      step: 2,
      condition: "VC investment > $2B annually",
      outcome: "Strong commercial interest confirmed",
      confidence: 0.88,
    },
    {
      step: 3,
      condition: "TRL progression: 4 → 6 in 2 years",
      outcome: "Accelerated development trajectory",
      confidence: 0.85,
    },
    {
      step: 4,
      condition: "Technical barriers remain > 3 major challenges",
      outcome: "Adoption timeline extended by 2-3 years",
      confidence: 0.78,
    },
    {
      step: 5,
      condition: "Combined factors analysis",
      outcome: prediction,
      confidence: confidence / 100,
    },
  ];

  const counterfactualScenarios: CounterfactualScenario[] = [
    {
      id: "1",
      title: "Breakthrough in Error Correction",
      description: "If quantum error correction advances by 5 years",
      change: "Technical barriers reduced by 60%",
      predictedOutcome: "Peak adoption moves from 2034 to 2031",
      probability: 0.35,
    },
    {
      id: "2",
      title: "Reduced VC Investment",
      description: "If annual investment drops below $1B",
      change: "Commercial development slows",
      predictedOutcome: "Market size 2030 reduced by 40%",
      probability: 0.22,
    },
    {
      id: "3",
      title: "Favorable Regulation",
      description: "If comprehensive standards established by 2026",
      change: "Regulatory clarity accelerates adoption",
      predictedOutcome: "2030 adoption rate increases by 15%",
      probability: 0.48,
    },
    {
      id: "4",
      title: "Major Technical Setback",
      description: "If fundamental physics challenge discovered",
      change: "TRL progression stalls for 3-5 years",
      predictedOutcome: "Timeline extended, adoption curve flattens",
      probability: 0.18,
    },
  ];

  const modelAssumptions = [
    {
      category: "Historical Patterns",
      assumption:
        "Technology adoption follows logistic S-curve based on past innovations",
      confidence: "High",
      limitation:
        "Revolutionary technologies may exhibit non-standard adoption patterns",
    },
    {
      category: "Market Dynamics",
      assumption: "Current market conditions and trends will continue with gradual evolution",
      confidence: "Medium",
      limitation: "Black swan events or major disruptions not accounted for",
    },
    {
      category: "Technical Development",
      assumption: "TRL progression follows typical research-to-market timeline",
      confidence: "Medium-High",
      limitation: "Breakthrough discoveries could significantly accelerate progress",
    },
    {
      category: "Economic Factors",
      assumption: "Investment levels correlate with development speed",
      confidence: "High",
      limitation: "Efficiency of capital deployment varies by organization",
    },
    {
      category: "Competitive Landscape",
      assumption: "No single player will achieve monopolistic control",
      confidence: "Medium",
      limitation: "Winner-take-all dynamics possible in platform technologies",
    },
  ];

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case "positive":
        return "text-green-500 bg-green-500/10";
      case "negative":
        return "text-red-500 bg-red-500/10";
      case "neutral":
        return "text-yellow-500 bg-yellow-500/10";
      default:
        return "";
    }
  };

  const getImpactIcon = (impact: string) => {
    switch (impact) {
      case "positive":
        return <TrendingUp className="h-4 w-4" />;
      case "negative":
        return <AlertTriangle className="h-4 w-4" />;
      case "neutral":
        return <Info className="h-4 w-4" />;
      default:
        return null;
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg">
      {/* Header */}
      <div className="p-6 border-b border-border">
        <div className="flex items-center gap-3 mb-2">
          <Brain className="h-6 w-6 text-primary" />
          <h2 className="text-xl font-bold">Model Explainability</h2>
        </div>
        <p className="text-sm text-muted-foreground">
          Understanding how <span className="font-medium">{modelName}</span>{" "}
          arrived at this prediction
        </p>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-border">
        <button
          onClick={() => setActiveTab("features")}
          className={`flex-1 px-4 py-3 text-sm font-medium transition-colors ${
            activeTab === "features"
              ? "border-b-2 border-primary text-primary"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          <div className="flex items-center justify-center gap-2">
            <BarChart3 className="h-4 w-4" />
            Feature Importance
          </div>
        </button>
        <button
          onClick={() => setActiveTab("path")}
          className={`flex-1 px-4 py-3 text-sm font-medium transition-colors ${
            activeTab === "path"
              ? "border-b-2 border-primary text-primary"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          <div className="flex items-center justify-center gap-2">
            <Activity className="h-4 w-4" />
            Decision Path
          </div>
        </button>
        <button
          onClick={() => setActiveTab("scenarios")}
          className={`flex-1 px-4 py-3 text-sm font-medium transition-colors ${
            activeTab === "scenarios"
              ? "border-b-2 border-primary text-primary"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          <div className="flex items-center justify-center gap-2">
            <Lightbulb className="h-4 w-4" />
            What-If Scenarios
          </div>
        </button>
        <button
          onClick={() => setActiveTab("assumptions")}
          className={`flex-1 px-4 py-3 text-sm font-medium transition-colors ${
            activeTab === "assumptions"
              ? "border-b-2 border-primary text-primary"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          <div className="flex items-center justify-center gap-2">
            <FileText className="h-4 w-4" />
            Assumptions
          </div>
        </button>
      </div>

      {/* Content */}
      <div className="p-6">
        {activeTab === "features" && (
          <div className="space-y-4">
            <p className="text-sm text-muted-foreground mb-4">
              These factors contributed most significantly to the prediction. Importance
              values show relative contribution.
            </p>
            {featureContributions.map((feature, idx) => (
              <div key={idx} className="space-y-2">
                <div
                  className="flex items-center justify-between p-4 bg-muted/50 rounded-lg cursor-pointer hover:bg-muted transition-colors"
                  onClick={() =>
                    setExpandedFeature(
                      expandedFeature === feature.feature ? null : feature.feature
                    )
                  }
                >
                  <div className="flex items-center gap-3 flex-1">
                    <div className={`p-2 rounded ${getImpactColor(feature.impact)}`}>
                      {getImpactIcon(feature.impact)}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <h4 className="font-semibold">{feature.feature}</h4>
                        <span className="text-sm font-bold">
                          {(feature.importance * 100).toFixed(0)}%
                        </span>
                      </div>
                      <div className="w-full bg-muted rounded-full h-2">
                        <div
                          className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full"
                          style={{ width: `${feature.importance * 100}%` }}
                        />
                      </div>
                    </div>
                  </div>
                  {expandedFeature === feature.feature ? (
                    <ChevronUp className="h-5 w-5 text-muted-foreground ml-2" />
                  ) : (
                    <ChevronDown className="h-5 w-5 text-muted-foreground ml-2" />
                  )}
                </div>

                {expandedFeature === feature.feature && (
                  <div className="ml-4 p-4 bg-muted/30 rounded-lg space-y-3 border border-border">
                    <p className="text-sm text-muted-foreground">
                      {feature.description}
                    </p>
                    <div>
                      <h5 className="text-sm font-semibold mb-2">Key Evidence:</h5>
                      <ul className="space-y-1">
                        {feature.examples.map((example, i) => (
                          <li key={i} className="text-sm text-muted-foreground flex gap-2">
                            <span className="text-primary">•</span>
                            {example}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {activeTab === "path" && (
          <div className="space-y-4">
            <p className="text-sm text-muted-foreground mb-4">
              Step-by-step reasoning process that led to the final prediction.
            </p>
            <div className="relative">
              {/* Vertical line */}
              <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-border" />

              {decisionPath.map((step, idx) => (
                <div key={idx} className="relative flex gap-4 mb-6">
                  <div className="relative z-10 flex items-center justify-center w-12 h-12 bg-card border-2 border-primary rounded-full font-bold text-primary">
                    {step.step}
                  </div>
                  <div className="flex-1 pt-2">
                    <div className="p-4 bg-muted/50 rounded-lg border border-border">
                      <div className="flex items-start justify-between mb-2">
                        <h4 className="font-semibold">{step.condition}</h4>
                        <span className="text-xs text-muted-foreground">
                          {(step.confidence * 100).toFixed(0)}% confidence
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground">{step.outcome}</p>
                      <div className="mt-2 w-full bg-muted rounded-full h-1.5">
                        <div
                          className="bg-gradient-to-r from-blue-500 to-purple-500 h-1.5 rounded-full"
                          style={{ width: `${step.confidence * 100}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "scenarios" && (
          <div className="space-y-4">
            <p className="text-sm text-muted-foreground mb-4">
              How the prediction would change under different circumstances.
            </p>
            {counterfactualScenarios.map((scenario) => (
              <div
                key={scenario.id}
                className="p-4 bg-muted/50 rounded-lg border border-border space-y-3"
              >
                <div className="flex items-start justify-between">
                  <h4 className="font-semibold">{scenario.title}</h4>
                  <span className="px-2 py-1 bg-primary/20 text-primary text-xs font-medium rounded">
                    {(scenario.probability * 100).toFixed(0)}% likely
                  </span>
                </div>
                <p className="text-sm text-muted-foreground">{scenario.description}</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="p-3 bg-blue-500/10 border border-blue-500/20 rounded">
                    <div className="text-xs text-blue-400 mb-1">Change:</div>
                    <div className="text-sm font-medium">{scenario.change}</div>
                  </div>
                  <div className="p-3 bg-purple-500/10 border border-purple-500/20 rounded">
                    <div className="text-xs text-purple-400 mb-1">Predicted Outcome:</div>
                    <div className="text-sm font-medium">{scenario.predictedOutcome}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === "assumptions" && (
          <div className="space-y-4">
            <p className="text-sm text-muted-foreground mb-4">
              Key assumptions underlying this model and their limitations.
            </p>
            {modelAssumptions.map((item, idx) => (
              <div
                key={idx}
                className="p-4 bg-muted/50 rounded-lg border border-border space-y-2"
              >
                <div className="flex items-center justify-between">
                  <h4 className="font-semibold">{item.category}</h4>
                  <span
                    className={`px-2 py-1 text-xs font-medium rounded ${
                      item.confidence === "High"
                        ? "bg-green-500/20 text-green-400"
                        : item.confidence === "Medium-High"
                        ? "bg-blue-500/20 text-blue-400"
                        : "bg-yellow-500/20 text-yellow-400"
                    }`}
                  >
                    {item.confidence} Confidence
                  </span>
                </div>
                <p className="text-sm text-muted-foreground">{item.assumption}</p>
                <div className="p-2 bg-yellow-500/10 border border-yellow-500/20 rounded flex gap-2">
                  <AlertTriangle className="h-4 w-4 text-yellow-500 flex-shrink-0 mt-0.5" />
                  <p className="text-xs text-yellow-400">{item.limitation}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}