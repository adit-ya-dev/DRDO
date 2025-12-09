// lib/mock-data.ts - Real Indian Technology Data
import {
  Activity,
  FileText,
  TrendingUp,
  Bell,
  Eye,
  DollarSign,
  Sparkles
} from "lucide-react"
import { KPIMetric, Signal, ActivityItem, PatentData, FundingData, TRLData } from "@/types/dashboard"

export const mockKPIs: KPIMetric[] = [
  {
    label: "Technologies Tracked",
    value: 156,
    change: 18,
    changeLabel: "+18 this month",
    icon: Activity,
    trend: "up"
  },
  {
    label: "Patents (Last 30d)",
    value: "892",
    change: 12.5,
    changeLabel: "+12.5% vs previous period",
    icon: FileText,
    trend: "up"
  },
  {
    label: "TRL ≥7 Technologies",
    value: 47,
    change: 8,
    changeLabel: "+8 moved to mature",
    icon: TrendingUp,
    trend: "up"
  },
  {
    label: "Active Alerts",
    value: 15,
    change: -3,
    changeLabel: "-3 resolved",
    icon: Bell,
    trend: "down"
  },
  {
    label: "Watched Technologies",
    value: 32,
    change: 5,
    changeLabel: "+5 added",
    icon: Eye,
    trend: "up"
  }
]

// Patent data with proper date format for chart display
export const mockPatentData: PatentData[] = [
  { date: "2024-01-01", filings: 68, citations: 42 },
  { date: "2024-01-08", filings: 82, citations: 56 },
  { date: "2024-01-15", filings: 95, citations: 67 },
  { date: "2024-01-22", filings: 112, citations: 78 },
  { date: "2024-01-29", filings: 128, citations: 89 },
  { date: "2024-02-05", filings: 145, citations: 98 },
  { date: "2024-02-12", filings: 162, citations: 112 },
  { date: "2024-02-19", filings: 178, citations: 125 },
  { date: "2024-02-26", filings: 195, citations: 138 },
  { date: "2024-03-05", filings: 218, citations: 156 },
  { date: "2024-03-12", filings: 235, citations: 172 },
  { date: "2024-03-19", filings: 256, citations: 189 },
  { date: "2024-03-26", filings: 278, citations: 205 },
  { date: "2024-04-02", filings: 295, citations: 223 },
  { date: "2024-04-09", filings: 312, citations: 238 },
  { date: "2024-04-16", filings: 334, citations: 256 },
  { date: "2024-04-23", filings: 358, citations: 275 },
  { date: "2024-04-30", filings: 382, citations: 294 },
  { date: "2024-05-07", filings: 405, citations: 312 },
  { date: "2024-05-14", filings: 428, citations: 331 },
  { date: "2024-05-21", filings: 452, citations: 349 },
  { date: "2024-05-28", filings: 478, citations: 368 },
  { date: "2024-06-04", filings: 502, citations: 387 },
  { date: "2024-06-11", filings: 528, citations: 405 },
  { date: "2024-06-18", filings: 554, citations: 424 },
  { date: "2024-06-25", filings: 582, citations: 443 },
  { date: "2024-07-02", filings: 608, citations: 462 },
  { date: "2024-07-09", filings: 635, citations: 481 },
  { date: "2024-07-16", filings: 662, citations: 501 },
  { date: "2024-07-23", filings: 690, citations: 520 },
  { date: "2024-07-30", filings: 718, citations: 540 },
  { date: "2024-08-06", filings: 746, citations: 559 },
  { date: "2024-08-13", filings: 775, citations: 579 },
  { date: "2024-08-20", filings: 804, citations: 598 },
  { date: "2024-08-27", filings: 833, citations: 618 },
  { date: "2024-09-03", filings: 862, citations: 638 },
  { date: "2024-09-10", filings: 892, citations: 658 },
  { date: "2024-09-17", filings: 922, citations: 678 },
  { date: "2024-09-24", filings: 952, citations: 698 },
  { date: "2024-10-01", filings: 982, citations: 718 },
  { date: "2024-10-08", filings: 1012, citations: 739 },
  { date: "2024-10-15", filings: 1043, citations: 759 },
  { date: "2024-10-22", filings: 1074, citations: 780 },
  { date: "2024-10-29", filings: 1105, citations: 801 },
  { date: "2024-11-05", filings: 1137, citations: 822 },
  { date: "2024-11-12", filings: 1169, citations: 843 },
  { date: "2024-11-19", filings: 1201, citations: 864 },
  { date: "2024-11-26", filings: 1234, citations: 886 },
  { date: "2024-12-03", filings: 1267, citations: 907 },
  { date: "2024-12-08", filings: 1292, citations: 925 },
]

export const mockFundingData: FundingData[] = [
  { month: "Jan", amount: 12000000 },
  { month: "Feb", amount: 18000000 },
  { month: "Mar", amount: 25000000 },
  { month: "Apr", amount: 34000000 },
  { month: "May", amount: 45000000 },
  { month: "Jun", amount: 58000000 },
  { month: "Jul", amount: 72000000 },
  { month: "Aug", amount: 89000000 },
  { month: "Sep", amount: 105000000 },
  { month: "Oct", amount: 128000000 },
  { month: "Nov", amount: 156000000 },
  { month: "Dec", amount: 189000000 },
]

export const mockTRLDistribution: TRLData[] = [
  { name: "TRL 1-3 (Early)", value: 42, color: "#ef4444" },
  { name: "TRL 4-6 (Mid)", value: 67, color: "#f59e0b" },
  { name: "TRL 7-9 (Mature)", value: 47, color: "#10b981" },
  { name: "TRL 9+ (Commercial)", value: 28, color: "#3b82f6" },
]

export const mockActivities: ActivityItem[] = [
  {
    id: "1",
    type: "Patent",
    description: "DRDO files 23 new patents for indigenous radar technology",
    timestamp: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
    tech: "Defense Electronics"
  },
  {
    id: "2",
    type: "Funding",
    description: "Ola Electric raises ₹5,000 Cr for battery manufacturing expansion",
    timestamp: new Date(Date.now() - 45 * 60 * 1000).toISOString(),
    tech: "Electric Vehicles"
  },
  {
    id: "3",
    type: "Publication",
    description: "IISc: Breakthrough in perovskite solar cell efficiency reaches 24.8%",
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    tech: "Solar Energy"
  },
  {
    id: "4",
    type: "Breakthrough",
    description: "ISRO successfully tests semi-cryogenic engine for Gaganyaan mission",
    timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
    tech: "Space Technology"
  },
  {
    id: "5",
    type: "Funding",
    description: "Agnikul Cosmos secures $11M Series A for 3D-printed rocket engines",
    timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(),
    tech: "Space Technology"
  },
  {
    id: "6",
    type: "Patent",
    description: "IIT Madras patents novel graphene-based water purification system",
    timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString(),
    tech: "Water Technology"
  },
  {
    id: "7",
    type: "Breakthrough",
    description: "HAL completes first flight of indigenous Tejas Mk2 fighter jet",
    timestamp: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(),
    tech: "Aerospace"
  },
  {
    id: "8",
    type: "Publication",
    description: "IIT Bombay: AI model for early crop disease detection published in Nature",
    timestamp: new Date(Date.now() - 18 * 60 * 60 * 1000).toISOString(),
    tech: "AgriTech"
  },
  {
    id: "9",
    type: "Funding",
    description: "Skyroot Aerospace raises ₹403 Cr led by GIC Singapore",
    timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
    tech: "Space Technology"
  },
  {
    id: "10",
    type: "Patent",
    description: "CSIR files 15 patents for indigenous COVID-19 diagnostic kits",
    timestamp: new Date(Date.now() - 30 * 60 * 60 * 1000).toISOString(),
    tech: "Healthcare"
  },
  {
    id: "11",
    type: "Breakthrough",
    description: "NPCI's UPI processes 10 billion transactions in single month",
    timestamp: new Date(Date.now() - 36 * 60 * 60 * 1000).toISOString(),
    tech: "FinTech"
  },
  {
    id: "12",
    type: "Publication",
    description: "IIT Delhi: Quantum computing algorithm for drug discovery in Science",
    timestamp: new Date(Date.now() - 42 * 60 * 60 * 1000).toISOString(),
    tech: "Quantum Computing"
  },
  {
    id: "13",
    type: "Funding",
    description: "Pixxel raises $36M for hyperspectral satellite constellation",
    timestamp: new Date(Date.now() - 48 * 60 * 60 * 1000).toISOString(),
    tech: "Space Technology"
  },
  {
    id: "14",
    type: "Patent",
    description: "Tata Motors patents advanced battery thermal management system",
    timestamp: new Date(Date.now() - 54 * 60 * 60 * 1000).toISOString(),
    tech: "Electric Vehicles"
  },
  {
    id: "15",
    type: "Breakthrough",
    description: "BARC achieves milestone in thorium-based nuclear reactor development",
    timestamp: new Date(Date.now() - 60 * 60 * 60 * 1000).toISOString(),
    tech: "Nuclear Energy"
  },
  {
    id: "16",
    type: "Publication",
    description: "IIIT Hyderabad: Novel NLP model for Indian languages in ACL",
    timestamp: new Date(Date.now() - 66 * 60 * 60 * 1000).toISOString(),
    tech: "AI/ML"
  },
  {
    id: "17",
    type: "Funding",
    description: "BluSmart raises $42M for electric mobility expansion",
    timestamp: new Date(Date.now() - 72 * 60 * 60 * 1000).toISOString(),
    tech: "Electric Vehicles"
  },
  {
    id: "18",
    type: "Patent",
    description: "BEL patents indigenous software-defined radio for military use",
    timestamp: new Date(Date.now() - 78 * 60 * 60 * 1000).toISOString(),
    tech: "Defense Electronics"
  },
  {
    id: "19",
    type: "Breakthrough",
    description: "CDAC develops India's first indigenous microprocessor 'Vega'",
    timestamp: new Date(Date.now() - 84 * 60 * 60 * 1000).toISOString(),
    tech: "Semiconductors"
  },
  {
    id: "20",
    type: "Publication",
    description: "IISc Bangalore: Breakthrough in carbon capture technology in Nature Energy",
    timestamp: new Date(Date.now() - 90 * 60 * 60 * 1000).toISOString(),
    tech: "Climate Tech"
  },
  {
    id: "21",
    type: "Funding",
    description: "Log9 Materials raises ₹175 Cr for rapid-charging battery tech",
    timestamp: new Date(Date.now() - 96 * 60 * 60 * 1000).toISOString(),
    tech: "Energy Storage"
  },
  {
    id: "22",
    type: "Patent",
    description: "ICAR patents drought-resistant wheat variety for climate resilience",
    timestamp: new Date(Date.now() - 102 * 60 * 60 * 1000).toISOString(),
    tech: "AgriTech"
  },
  {
    id: "23",
    type: "Breakthrough",
    description: "ISRO's NavIC achieves 1-meter accuracy for civilian applications",
    timestamp: new Date(Date.now() - 108 * 60 * 60 * 1000).toISOString(),
    tech: "Navigation"
  },
  {
    id: "24",
    type: "Publication",
    description: "IIT Kanpur: 5G-Advanced testbed results published in IEEE",
    timestamp: new Date(Date.now() - 114 * 60 * 60 * 1000).toISOString(),
    tech: "Telecommunications"
  },
  {
    id: "25",
    type: "Funding",
    description: "Bellatrix Aerospace secures $8M for green propulsion systems",
    timestamp: new Date(Date.now() - 120 * 60 * 60 * 1000).toISOString(),
    tech: "Space Technology"
  },
]

export const mockSignals: Signal[] = [
  {
    id: "1",
    type: "patent",
    title: "DRDO achieves 95% accuracy in indigenous AI-based threat detection",
    tech: "Defense AI",
    importance: "high",
    date: "3 hours ago",
    value: "23 patents"
  },
  {
    id: "2",
    type: "funding",
    title: "Ola Electric raises ₹5,000 Cr led by Temasek for battery gigafactory",
    tech: "Electric Vehicles",
    importance: "high",
    date: "6 hours ago",
    value: "₹5,000 Cr"
  },
  {
    id: "3",
    type: "breakthrough",
    title: "ISRO successfully tests semi-cryogenic engine for heavy-lift rockets",
    tech: "Space Technology",
    importance: "high",
    date: "1 day ago"
  },
  {
    id: "4",
    type: "publication",
    title: "IISc: Perovskite solar cells achieve 24.8% efficiency breakthrough",
    tech: "Solar Energy",
    importance: "high",
    date: "2 days ago"
  },
  {
    id: "5",
    type: "funding",
    title: "Agnikul Cosmos raises $11M for world's first 3D-printed rocket engine",
    tech: "Space Technology",
    importance: "high",
    date: "3 days ago",
    value: "$11M"
  },
  {
    id: "6",
    type: "breakthrough",
    title: "UPI processes 10 billion transactions, largest real-time payment system",
    tech: "FinTech",
    importance: "high",
    date: "4 days ago"
  },
  {
    id: "7",
    type: "patent",
    title: "IIT Madras patents graphene-based arsenic removal from groundwater",
    tech: "Water Technology",
    importance: "high",
    date: "5 days ago",
    value: "8 patents"
  },
  {
    id: "8",
    type: "publication",
    title: "IIT Bombay: AI crop disease detection achieves 97% accuracy in Nature",
    tech: "AgriTech",
    importance: "high",
    date: "6 days ago"
  },
]