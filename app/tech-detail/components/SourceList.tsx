"use client";

import { useState } from "react";
import {
  FileText,
  Award,
  Lightbulb,
  Users,
  DollarSign,
  Newspaper,
  ExternalLink,
  Download,
  Quote,
  Filter,
  Search,
  ChevronDown,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

// Assuming these types exist in "@/types/tech-detail"
type SourceType = "patent" | "paper" | "demo" | "startup" | "funding" | "news";

interface Source {
  id: string;
  title: string;
  authors: string[];
  organization: string;
  date: string; // YYYY-MM-DD format
  url: string;
  rawDocumentUrl?: string;
  type: SourceType;
  confidence: "high" | "medium" | "low";
  impactScore: number; // 0-100
  citationCount?: number;
  usedInForecast?: boolean;
  forecastWeight?: number; // 0-1
  abstract?: string;
  tags: string[];
}


// --- HARDCODED DATA GENERATION ---

const generateSourceData = (
  title: string,
  authors: string | string[],
  org: string,
  dateStr: string,
  url: string,
  type: SourceType,
  confidence: "high" | "medium" | "low" = "medium"
): Source => {
  // Generate a simple ID
  const id = title.toLowerCase().replace(/[^a-z0-9]+/g, "_").slice(0, 50) + "_" + Math.random().toString(36).substring(2, 6);

  // Format date string to YYYY-MM-DD or default
  let date: string;
  if (dateStr === "n.d.") {
    date = "1970-01-01"; // Placeholder for sorting "no date"
  } else {
    try {
      const d = new Date(dateStr);
      date = d.toISOString().split('T')[0];
    } catch {
      date = "1970-01-01";
    }
  }

  // Convert authors to array
  const authorArray = Array.isArray(authors) ? authors : (authors ? authors.split(', ').filter(a => a) : []);

  // Simple placeholder data
  const baseTags = [org.split(' ')[0], type, date.split('-')[0]];
  const citationCount = type === 'paper' ? Math.floor(Math.random() * 50) + 5 : (type === 'patent' ? Math.floor(Math.random() * 20) + 1 : undefined);
  const impactScore = Math.floor(Math.random() * 50) + 50; // default to medium-high impact

  return {
    id,
    title,
    authors: authorArray,
    organization: org,
    date,
    url,
    rawDocumentUrl: (url.endsWith('.pdf') || url.includes('researchgate')) ? url : undefined,
    type,
    confidence,
    impactScore,
    citationCount,
    usedInForecast: confidence === 'high' && Math.random() < 0.4,
    forecastWeight: confidence === 'high' ? (Math.random() * 0.5 + 0.5) : undefined,
    abstract: `This source provides key insights regarding ${title.toLowerCase()}. It covers topics like ${baseTags.join(', ')} and their implications for the second-life battery ecosystem.`,
    tags: baseTags.filter(t => t),
  };
};

const hardcodedSources: Source[] = [
  generateSourceData("ACCURE – Battery Intelligence", "Accure analytics", "ACCURE", "n.d.", "https://www.accure.net/", "startup", "medium"),
  generateSourceData("Battery second-life: unpacking opportunities and barriers for the reuse of electric vehicle batteries", "Ambrose, H., Kendall, A., Slattery, M., & Steckell, T.", "AG Consulting", "2020-05-12", "https://equation.wpengine.com/wp-content/uploads/2020/05/AG-Reuse-Brief_5-12-F.pdf", "paper", "high"),
  generateSourceData("How it works", "", "Ample", "n.d.", "https://ample.com/how-it-works/", "startup", "medium"),
  generateSourceData("BMW Group and PG&E Plug-In to Leverage Renewable Energy and Sustainably Power Electric Vehicles", "", "BMW Press", "2021-03-22", "https://www.press.bmwgroup.com/usa/article/detail/T0328209EN_US/bmw-group-and-pg-e-plug-in-to-leverage-renewable-energy-and-sustainably-power-electric-vehicles?language=en_US", "news", "high"),
  generateSourceData("BSES one of the first Discom in India to launch block chain technology platform", "", "BSES", "2019-11-01", "https://www.bsesdelhi.com/documents/55701/1190197189/Blockchain_November_13_Eng.pdf", "news", "high"),
  generateSourceData("Lithium-ion Car Battery Recycling Advisory Group | CalEPA", "", "CEPA (CalEPA)", "n.d.", "https://calepa.ca.gov/lithium-ion-car-battery-recycling-advisory-group/", "policy", "high"),
  generateSourceData("Taiwan's Gogoro develops smart parking meters with EcoLumina", "Chang, E.", "Taiwan News", "2021-12-14", "https://www.taiwannews.com.tw/en/news/4375518", "news", "medium"),
  generateSourceData("Increased Adoption of EVs Accelerates Lithium-ion Batteries", "", "Deloitte", "2021", "https://www2.deloitte.com/in/en/industries/energy-and-resources/in-energy-and-resources-recycling-and-second-life-use-of-lithiumion-batteries-noexp.html", "paper", "high"),
  generateSourceData("Electric vehicle fast charging with second-life batteries", "", "Plugin-magazine.com", "2017-09-03", "https://plugin-magazine.com/driving/electric-vehicle-fast-charging-with-second-life-batteries/", "news", "medium"),
  generateSourceData("Electric vehicles, second life batteries, and their effect on the power sector", "Engel, H., Hertzke, P., & Siccardo, G.", "McKinsey & Company", "2019-04-30", "https://www.mckinsey.com/industries/automotive-and-assembly/our-insights/second-life-ev-batteries-the-new-est-value-pool-in-energy-storage", "paper", "high"),
  generateSourceData("Electrifying India: building blocks for a sustainable EV ecosystem", "", "EY & ASSOCHAM", "2018-05-01", "https://www.egmagpro.com/wp-content/uploads/2018/06/ey-electrifying-india-building-blocks-for-a-sustainable-ev-ecosystem-min.pdf", "paper", "high"),
  generateSourceData("The Global Battery Alliance Battery Passport: Giving an identity to the EV's most important component", "", "Global Battery Alliance / WEF", "2020-11-01", "https://www.globalbattery.org/media/publications/wef-gba-battery-passport-overview-2021.pdf", "paper", "high"),
  generateSourceData("Vattenfall, BMW and Bosch test second-life EV battery electricity storage in Hamburg for grid stabilization", "", "Green Car Congress", "2016-09-23", "https://www.greencarcongress.com/2016/09/20160923-bmw.html", "news", "high"),
  generateSourceData("Breaking down EV Myths in India - EVTechnology", "Gulia, J.", "The Climate Group", "2020-08-11", "https://www.theclimategroup.org/our-work/news/breaking-down-ev-myths-india-ev-technology", "news", "medium"),
  generateSourceData("New EU regulatory framework for batteries", "Halleux, V.", "European Parliament", "2021-03-01", "https://www.europarl.europa.eu/RegData/etudes/BRIE/2021/689337/EPRS_BRI(2021)689337_EN.pdf", "policy", "high"),
  generateSourceData("How battery reuse & recycling must expand to scale in China", "Hampel, C.", "Electrive.com", "2022-01-29", "https://www.electrive.com/2022/01/29/battery-reuse-recycling-expands-to-scale-in-china/", "news", "high"),
  generateSourceData("A Comprehensive Review on Second-Life Batteries: Current State, Manufacturing Considerations, Applications, Impacts, Barriers & Potential Solutions, Business Strategies, and Policies", "Hossain, E., Faruque, H. M. R., Haq Sunny, M. S., Mohammad, N., Murtaugh, D., & Mody, J.", "IEEE Access", "2019", "https://www.researchgate.net/publication/333376139_A_Comprehensive_Review_on_Second-Life_Batteries_Current_State_Manufacturing_Considerations_Applications_Impacts_Barriers_Potential_Solutions_Business_Strategies_and_Policies", "paper", "high"),
  generateSourceData("Environmental Impact of Electric Car Batteries (Production, Use & Disposal)", "Hugh", "Get Green Now", "2020-07-05", "https://get-green-now.com/environmental-impact-electric-vehicle-batteries/", "news", "low"),
  generateSourceData("This Dutch football stadium creates its own energy", "Hutt, R.", "World Economic Forum", "2018-07-06", "https://www.weforum.org/agenda/2018/07/netherlands-football-johan-cruijff-stadium-electric-car-batteries/", "news", "medium"),
  generateSourceData("Innovation landscape brief: Peer-to-peer electricity trading", "", "IRENA", "2020", "https://www.irena.org/-/media/Files/IRENA/Agency/Publication/2020/Jul/IRENA_Peer-to-peer_trading_2020.pdf?la=en&hash=D3F2E45BBA6FAC15B9C193F64CA3C8CBFE3F6F41", "paper", "high"),
  generateSourceData("EV update December 2021 for India market new product launches, sales", "", "JMK Research", "2021-12-31", "https://jmkresearch.com/electric-vehicles-published-reports/monthly-electric-vehicles-update/monthly-ev-update-december-2021/", "paper", "medium"),
  generateSourceData("Recycling of lithium-ion batteries in India- $1,000 million opportunity", "", "JMK Research & Analytics", "2019-10-01", "https://jmkresearch.com/electric-vehicles-published-reports/recycling-of-lithium-ion-batteries-in-india-1000-million-opportunity/", "paper", "high"),
  generateSourceData("The Use of Second Life Electric Vehicle Batteries for Grid Support", "Lacey, G., Putrus, G., & Salim, A.", "IEEE Eurocon", "2013", "researchgate.net/publication/261494809_The_use_of_second_life_electric_vehicle_batteries_for_grid_support/citation/download", "paper", "high"),
  generateSourceData("Peer-to-Peer (P2P) Electricity Trading in Distribution Systems of the Future", "Liu, Y., Wu, L., & Li, J.", "The Electricity Journal", "2019", "https://www.sciencedirect.com/science/article/abs/pii/S1040619019300284", "paper", "medium"),
  generateSourceData("A Vision for a Sustainable Battery Value Chain in 2030 Unlocking the Full Potential to Power Sustainable Development and Climate Change Mitigation", "", "McKinsey & Company, WEF, Systemiq, & Global Battery Alliance Supervisory Council", "2019", "https://www3.weforum.org/docs/WEF_A_Vision_for_a_Sustainable_Battery_Value_Chain_in_2030_Report.pdf", "paper", "high"),
  generateSourceData("Feasibility of utilising second life EV batteries: Applications, lifespan, economics, environmental impact, assessment, and challenges", "Mohammed Harram, M. H. S., Lee, J. W., Ramasamy, G., Nyu, E. E., Thiagarajah, S. P., & Lee, Y. H.", "Alexandria Engineering Journal", "2021-03-01", "https://www.sciencedirect.com/science/article/pii/S1110016821001757#!", "paper", "medium"),
  generateSourceData("The Case for a Circular Economy in Electric Vehicle Batteries", "Niese, N.", "BCG", "2020-09-14", "https://www.bcg.com/publications/2020/case-for-circular-economy-in-electric-vehicle-batteries", "paper", "high"),
  generateSourceData("Lithium battery reusing and recycling: A circular economy insight", "Pagliaro, M., & Meneguzzo, F.", "Heliyon", "2019-06-01", "https://www.sciencedirect.com/science/article/pii/S2405844019347012#bib17", "paper", "medium"),
  generateSourceData("Second Life: Carmakers and Storage Startups Get Serious About Reusing Batteries", "Pyper, J.", "Greentech Media", "2020-06-30", "https://www.greentechmedia.com/articles/read/car-makers-and-startups-get-serious-about-reusing-batteries", "news", "high"),
  generateSourceData("Peer to peer energy trading | Future of Energy", "Rafaelle, D., Bolwerk, V., Boske, L. t., & Tjallingii, I.", "Deloitte", "n.d.", "https://www2.deloitte.com/nl/nl/pages/energy-resources-industrials/articles/peer-to-peer-energy-trading.html", "news", "medium"),
  generateSourceData("Skilling Indians for an EV-Ready World", "Samantray, S. & Banswal, C.", "Ola Mobility Institute", "2022-02-01", "https://olawebcdn.com/ola-institute/skilling-indians.pdf", "paper", "high"),
  generateSourceData("Delhi Power Minister visits South Asia's Largest Battery Energy Storage System; appreciates Tata Power-DDL for Innovative Project in Delhi", "", "TATA Power DDL", "2021-08-01", "https://tatapower-ddl.com/pr-details/199/1825286/delhi-power-minister-visits-south-asia%E2%80%99s-largest-battery-energy-storage-system;-appreciates-tata-power-ddl-for-innovative-project-in-delhi", "news", "high"),
  generateSourceData("What is electricity trading?", "", "Drax", "2020-12-29", "https://www.drax.com/power-generation/what-is-electricity-trading/", "news", "low"),
];

// --- COMPONENT IMPLEMENTATION ---

export default function SourceList({
  // The sources prop will now be ignored/overridden by hardcoded data
  selectedSourceIds,
  highlightedEvidenceIds,
  onSourceSelect,
}: SourceListProps) {
  const sources: Source[] = hardcodedSources; // Use the hardcoded data

  const [searchQuery, setSearchQuery] = useState("");
  // Use all possible types for the filter options, derived from the SourceType definition
  const allSourceTypes: SourceType[] = ["patent", "paper", "demo", "startup", "funding", "news"];
  const [selectedTypes, setSelectedTypes] = useState<SourceType[]>([]);
  const [selectedConfidence, setSelectedConfidence] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState<"date" | "impact" | "citations">("date");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");
  const [showFilters, setShowFilters] = useState(false);

  const getSourceIcon = (type: SourceType) => {
    const iconClass = "h-4 w-4";
    switch (type) {
      case "patent":
        return <Award className={iconClass} />;
      case "paper":
        return <FileText className={iconClass} />;
      case "demo":
        return <Lightbulb className={iconClass} />;
      case "startup":
        return <Users className={iconClass} />;
      case "funding":
        return <DollarSign className={iconClass} />;
      case "news":
        return <Newspaper className={iconClass} />;
      default:
        return <FileText className={iconClass} />;
    }
  };

  const getSourceColor = (type: SourceType) => {
    switch (type) {
      case "patent":
        return "text-blue-400";
      case "paper":
        return "text-purple-400";
      case "demo":
        return "text-yellow-400";
      case "startup":
        return "text-green-400";
      case "funding":
        return "text-emerald-400";
      case "news":
        return "text-orange-400";
      default:
        return "text-muted-foreground";
    }
  };

  const getConfidenceBadge = (confidence: string) => {
    const colors = {
      high: "bg-green-500/10 text-green-500 border-green-500/20",
      medium: "bg-yellow-500/10 text-yellow-500 border-yellow-500/20",
      low: "bg-orange-500/10 text-orange-500 border-orange-500/20",
    };
    return colors[confidence as keyof typeof colors] || "bg-muted text-muted-foreground";
  };

  const toggleTypeFilter = (type: SourceType) => {
    if (selectedTypes.includes(type)) {
      setSelectedTypes(selectedTypes.filter((t) => t !== type));
    } else {
      setSelectedTypes([...selectedTypes, type]);
    }
  };

  const toggleConfidenceFilter = (confidence: string) => {
    if (selectedConfidence.includes(confidence)) {
      setSelectedConfidence(selectedConfidence.filter((c) => c !== confidence));
    } else {
      setSelectedConfidence([...selectedConfidence, confidence]);
    }
  };

  // Filter sources
  let filteredSources = sources.filter((source) => {
    const matchesSearch =
      searchQuery === "" ||
      source.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      source.organization?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      source.authors.some(author => author.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesType =
      selectedTypes.length === 0 || selectedTypes.includes(source.type);

    const matchesConfidence =
      selectedConfidence.length === 0 ||
      selectedConfidence.includes(source.confidence);

    return matchesSearch && matchesType && matchesConfidence;
  });

  // Sort sources
  filteredSources = [...filteredSources].sort((a, b) => {
    let comparison = 0;

    switch (sortBy) {
      case "date":
        // Treat "1970-01-01" (n.d.) as the oldest for default sorting
        comparison = new Date(a.date).getTime() - new Date(b.date).getTime();
        break;
      case "impact":
        comparison = a.impactScore - b.impactScore;
        break;
      case "citations":
        comparison = (a.citationCount || 0) - (b.citationCount || 0);
        break;
    }

    return sortOrder === "desc" ? -comparison : comparison;
  });

  const handleSourceClick = (sourceId: string) => {
    if (selectedSourceIds.includes(sourceId)) {
      onSourceSelect(selectedSourceIds.filter((id) => id !== sourceId));
    } else {
      onSourceSelect([...selectedSourceIds, sourceId]);
    }
  };

  const handleSelectAll = () => {
    if (selectedSourceIds.length === filteredSources.length) {
      onSourceSelect([]);
    } else {
      onSourceSelect(filteredSources.map((s) => s.id));
    }
  };

  const formatDate = (date: string) => {
    // Check for the "no date" placeholder
    if (date === "1970-01-01") return "No Date (N.D.)";

    return new Date(date).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  return (
    <div id="source-list" className="bg-card border border-border rounded-lg p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-semibold text-foreground mb-1">Source List</h2>
          <p className="text-sm text-muted-foreground">
            {filteredSources.length} of {sources.length} sources • {selectedSourceIds.length}{" "}
            selected
          </p>
        </div>

        <div className="flex items-center gap-2">
          {selectedSourceIds.length > 0 && (
            <>
              <button className="px-3 py-1.5 text-sm bg-background border border-border rounded-md hover:bg-muted transition-colors">
                <Quote className="h-4 w-4 inline mr-1" />
                Cite Selected
              </button>
              <button className="px-3 py-1.5 text-sm bg-background border border-border rounded-md hover:bg-muted transition-colors">
                <Download className="h-4 w-4 inline mr-1" />
                Export
              </button>
            </>
          )}
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="px-3 py-1.5 text-sm bg-background border border-border rounded-md hover:bg-muted transition-colors"
          >
            <Filter className="h-4 w-4 inline mr-1" />
            Filters
            <ChevronDown className={`h-4 w-4 inline ml-1 transition-transform ${showFilters ? 'rotate-180' : 'rotate-0'}`} />
          </button>
        </div>
      </div>

      {/* Search & Filters */}
      <div className="space-y-4 mb-6">
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search sources by title, author, or organization..."
            className="w-full pl-10 pr-4 py-2 bg-background border border-border rounded-md text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        {/* Filter Panel */}
        {showFilters && (
          <div className="p-4 bg-muted/50 rounded-lg space-y-4">
            {/* Type Filters */}
            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">
                Source Type
              </label>
              <div className="flex flex-wrap gap-2">
                {allSourceTypes.map((type) => (
                  <button
                    key={type}
                    onClick={() => toggleTypeFilter(type)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium border transition-colors ${selectedTypes.includes(type)
                      ? "bg-primary text-primary-foreground border-primary"
                      : "bg-background border-border text-muted-foreground hover:bg-muted"
                      }`}
                  >
                    {getSourceIcon(type)}
                    <span className="capitalize">{type}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Confidence Filters */}
            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">
                Confidence Level
              </label>
              <div className="flex gap-2">
                {["high", "medium", "low"].map((confidence) => (
                  <button
                    key={confidence}
                    onClick={() => toggleConfidenceFilter(confidence)}
                    className={`px-3 py-1.5 rounded-md text-xs font-medium border transition-colors ${selectedConfidence.includes(confidence)
                      ? getConfidenceBadge(confidence)
                      : "bg-background border-border text-muted-foreground hover:bg-muted"
                      }`}
                  >
                    {confidence.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>

            {/* Sort Options */}
            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">
                Sort By
              </label>
              <div className="flex gap-2">
                {[
                  { value: "date", label: "Date" },
                  { value: "impact", label: "Impact" },
                  { value: "citations", label: "Citations" },
                ].map((option) => (
                  <button
                    key={option.value}
                    onClick={() => {
                      if (sortBy === option.value) {
                        setSortOrder(sortOrder === "asc" ? "desc" : "asc");
                      } else {
                        setSortBy(option.value as any);
                        setSortOrder("desc");
                      }
                    }}
                    className={`px-3 py-1.5 rounded-md text-xs font-medium border transition-colors ${sortBy === option.value
                      ? "bg-primary text-primary-foreground border-primary"
                      : "bg-background border-border text-muted-foreground hover:bg-muted"
                      }`}
                  >
                    {option.label} {sortBy === option.value && (sortOrder === "asc" ? "↑" : "↓")}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Bulk Actions */}
      {filteredSources.length > 0 && (
        <div className="flex items-center gap-2 mb-4 pb-4 border-b border-border">
          <input
            type="checkbox"
            checked={selectedSourceIds.length === filteredSources.length}
            onChange={handleSelectAll}
            className="rounded border-border h-4 w-4 text-primary focus:ring-primary"
          />
          <span className="text-sm text-muted-foreground">Select All ({filteredSources.length})</span>
        </div>
      )}

      {/* Source Table */}
      <div className="space-y-2">
        {filteredSources.map((source) => {
          const isSelected = selectedSourceIds.includes(source.id);
          const isHighlighted = highlightedEvidenceIds.includes(source.id);

          return (
            <div
              key={source.id}
              className={`p-4 rounded-lg border transition-all cursor-pointer ${isHighlighted
                ? "bg-primary/5 border-primary ring-2 ring-primary/30"
                : isSelected
                  ? "bg-muted/50 border-muted-foreground/30"
                  : "bg-card border-border hover:border-muted-foreground/30 hover:bg-muted/50"
                }`}
              onClick={() => handleSourceClick(source.id)} // Make the whole item clickable
            >
              <div className="flex items-start gap-4">
                {/* Checkbox */}
                <input
                  type="checkbox"
                  checked={isSelected}
                  onChange={(e) => { e.stopPropagation(); handleSourceClick(source.id); }}
                  className="mt-1 rounded border-border h-4 w-4 text-primary focus:ring-primary"
                />

                {/* Icon */}
                <div className={`mt-1 flex-shrink-0 ${getSourceColor(source.type)}`}>
                  {getSourceIcon(source.type)}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-4 mb-2">
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-foreground mb-1">
                        {source.title}
                      </h3>
                      <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground mb-2">
                        {source.organization && (
                          <span>{source.organization}</span>
                        )}
                        {source.authors && source.authors.length > 0 && (
                          <>
                            <span className="text-xs">•</span>
                            <span className="truncate max-w-[200px] block">
                              {source.authors.join(", ")}
                            </span>
                          </>
                        )}
                        <span className="text-xs">•</span>
                        <span>{formatDate(source.date)}</span>
                      </div>
                    </div>

                    {/* Badges */}
                    <div className="flex flex-col items-end gap-2 flex-shrink-0">
                      <span
                        className={`px-2 py-0.5 text-xs font-medium rounded-full border ${getConfidenceBadge(
                          source.confidence
                        )}`}
                      >
                        {source.confidence.toUpperCase()}
                      </span>
                      <span className="text-xs text-muted-foreground capitalize">
                        {source.type}
                      </span>
                    </div>
                  </div>

                  {/* Abstract */}
                  {source.abstract && (
                    <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                      {source.abstract}
                    </p>
                  )}

                  {/* Metrics */}
                  <div className="flex flex-wrap items-center gap-4 mb-3">
                    <div className="flex items-center gap-1.5 text-xs">
                      <div className="w-20 h-1.5 bg-muted rounded-full overflow-hidden">
                        <div
                          className="h-full bg-primary rounded-full"
                          style={{ width: `${source.impactScore}%` }}
                        />
                      </div>
                      <span className="text-muted-foreground">
                        Impact: {source.impactScore}
                      </span>
                    </div>

                    {source.citationCount !== undefined && (
                      <span className="text-xs text-muted-foreground">
                        {source.citationCount} citations
                      </span>
                    )}

                    {source.usedInForecast && (
                      <div className="flex items-center gap-1 text-xs text-green-500">
                        <CheckCircle2 className="h-3 w-3" />
                        <span>
                          Used in forecast ({Math.round((source.forecastWeight || 0) * 100)}%
                          weight)
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Tags */}
                  {source.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1 mb-3">
                      {source.tags.slice(0, 5).map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 text-xs bg-muted text-muted-foreground rounded"
                        >
                          {tag}
                        </span>
                      ))}
                      {source.tags.length > 5 && (
                        <span className="px-2 py-0.5 text-xs text-muted-foreground">
                          +{source.tags.length - 5} more
                        </span>
                      )}
                    </div>
                  )}

                  {/* Actions */}
                  <div className="flex items-center gap-2">
                    {source.url && (
                      <a
                        href={source.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-primary hover:underline flex items-center gap-1"
                        onClick={(e) => e.stopPropagation()} // Prevent source selection on link click
                      >
                        View Source
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                    {source.rawDocumentUrl && (
                      <a
                        href={source.rawDocumentUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-primary hover:underline flex items-center gap-1"
                        onClick={(e) => e.stopPropagation()} // Prevent source selection on link click
                      >
                        Download Raw
                        <Download className="h-3 w-3" />
                      </a>
                    )}
                    <button
                      className="text-xs text-primary hover:underline"
                      onClick={(e) => e.stopPropagation()} // Prevent source selection on button click
                    >
                      Generate Citation
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}

        {filteredSources.length === 0 && (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <AlertCircle className="h-12 w-12 text-muted-foreground mb-3" />
            <p className="text-muted-foreground">No sources match your filters</p>
            <button
              onClick={() => {
                setSearchQuery("");
                setSelectedTypes([]);
                setSelectedConfidence([]);
              }}
              className="mt-4 text-sm text-primary hover:underline"
            >
              Clear all filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}