/**
 * Mock Data Library for Onboarding System
 * Provides comprehensive fallback data when API/database is unavailable
 */

import type {
  OnboardingStep,
  ChecklistItem,
  Domain,
  ConnectorPreset,
  WatchlistItem,
  TeamConfiguration,
  TourStep,
} from "@/types/onboarding";

// =============================================================================
// ONBOARDING PROGRESS MOCK DATA
// =============================================================================

export const mockOnboardingSteps: OnboardingStep[] = [
  {
    id: "step-001",
    title: "Select Your Domains",
    description: "Choose technology domains to focus on",
    completed: true,
    required: true,
    order: 1,
  },
  {
    id: "step-002",
    title: "Configure Data Sources",
    description: "Enable patent, funding, and research connectors",
    completed: true,
    required: true,
    order: 2,
  },
  {
    id: "step-003",
    title: "Build Watchlist",
    description: "Add technologies and organizations to monitor",
    completed: false,
    required: true,
    order: 3,
  },
  {
    id: "step-004",
    title: "Setup Alerts",
    description: "Configure notification preferences",
    completed: false,
    required: true,
    order: 4,
  },
  {
    id: "step-005",
    title: "Invite Team Members",
    description: "Collaborate with your organization",
    completed: false,
    required: false,
    order: 5,
  },
  {
    id: "step-006",
    title: "Explore Sample Data",
    description: "Try out search and analysis features",
    completed: false,
    required: false,
    order: 6,
  },
];

// =============================================================================
// CHECKLIST MOCK DATA
// =============================================================================

export const mockChecklist = {
  id: "checklist-001",
  userId: "user-001",
  progress: 40,
  items: [
    {
      id: "check-001",
      label: "Complete your profile",
      completed: true,
      optional: false,
      action: "/profile",
      helpText: "Add your organization details, role, and preferences to personalize your experience.",
    },
    {
      id: "check-002",
      label: "Select technology domains",
      completed: true,
      optional: false,
      action: "/onboarding/domains",
      helpText: "Choose which technology areas you want to track and analyze.",
    },
    {
      id: "check-003",
      label: "Enable data connectors",
      completed: false,
      optional: false,
      action: "/onboarding/connectors",
      helpText: "Connect to patent databases, funding sources, and research repositories.",
    },
    {
      id: "check-004",
      label: "Build your watchlist",
      completed: false,
      optional: false,
      action: "/onboarding/watchlist",
      helpText: "Add specific technologies, companies, or keywords to monitor.",
    },
    {
      id: "check-005",
      label: "Configure alerts",
      completed: false,
      optional: false,
      action: "/onboarding/alerts",
      helpText: "Set up notifications for patents, funding rounds, and breakthroughs.",
    },
    {
      id: "check-006",
      label: "Invite team members",
      completed: false,
      optional: true,
      action: "/team/invite",
      helpText: "Collaborate with colleagues by inviting them to your workspace.",
    },
    {
      id: "check-007",
      label: "Explore sample searches",
      completed: false,
      optional: true,
      action: "/search",
      helpText: "Try out pre-configured searches to see what IntelForge can do.",
    },
    {
      id: "check-008",
      label: "Generate your first report",
      completed: false,
      optional: true,
      action: "/reports/new",
      helpText: "Create a technology intelligence report to share with stakeholders.",
    },
  ],
};

// =============================================================================
// DOMAINS MOCK DATA
// =============================================================================

export const mockDomains: Domain[] = [
  {
    id: "domain-001",
    name: "Artificial Intelligence & Machine Learning",
    category: "Computing",
    description: "Neural networks, deep learning, natural language processing, computer vision",
    technologyCount: 3420,
    selected: true,
    trending: true,
  },
  {
    id: "domain-002",
    name: "Quantum Computing",
    category: "Computing",
    description: "Quantum algorithms, error correction, qubit technologies, quantum cryptography",
    technologyCount: 856,
    selected: true,
    trending: true,
  },
  {
    id: "domain-003",
    name: "Biotechnology & Gene Editing",
    category: "Life Sciences",
    description: "CRISPR, gene therapy, synthetic biology, protein engineering",
    technologyCount: 2104,
    selected: false,
    trending: true,
  },
  {
    id: "domain-004",
    name: "Clean Energy & Storage",
    category: "Energy",
    description: "Solar, wind, batteries, hydrogen fuel cells, grid storage",
    technologyCount: 1845,
    selected: true,
    trending: false,
  },
  {
    id: "domain-005",
    name: "Advanced Materials",
    category: "Materials Science",
    description: "Nanomaterials, metamaterials, graphene, smart materials",
    technologyCount: 1567,
    selected: false,
    trending: false,
  },
  {
    id: "domain-006",
    name: "Robotics & Automation",
    category: "Manufacturing",
    description: "Industrial robots, autonomous systems, collaborative robots, RPA",
    technologyCount: 1234,
    selected: false,
    trending: false,
  },
  {
    id: "domain-007",
    name: "Space Technology",
    category: "Aerospace",
    description: "Satellite systems, launch vehicles, space exploration, orbital platforms",
    technologyCount: 892,
    selected: false,
    trending: true,
  },
  {
    id: "domain-008",
    name: "Cybersecurity",
    category: "Information Security",
    description: "Encryption, threat detection, zero-trust architecture, quantum cryptography",
    technologyCount: 1678,
    selected: false,
    trending: false,
  },
];

// =============================================================================
// CONNECTORS MOCK DATA
// =============================================================================

export const mockConnectorPresets: ConnectorPreset[] = [
  {
    id: "connector-001",
    name: "USPTO Patents",
    category: "Patents",
    description: "US Patent and Trademark Office database",
    enabled: true,
    recommended: true,
    requiresAuth: false,
    syncFrequency: "daily",
    lastSync: new Date(Date.now() - 3600000).toISOString(),
  },
  {
    id: "connector-002",
    name: "arXiv Research Papers",
    category: "Research",
    description: "Open-access repository of scientific preprints",
    enabled: true,
    recommended: true,
    requiresAuth: false,
    syncFrequency: "daily",
    lastSync: new Date(Date.now() - 7200000).toISOString(),
  },
  {
    id: "connector-003",
    name: "Crunchbase Funding",
    category: "Funding",
    description: "Startup funding and acquisition data",
    enabled: false,
    recommended: true,
    requiresAuth: true,
    syncFrequency: "weekly",
    lastSync: null,
  },
  {
    id: "connector-004",
    name: "PubMed Biomedical",
    category: "Research",
    description: "Biomedical literature database",
    enabled: false,
    recommended: false,
    requiresAuth: false,
    syncFrequency: "daily",
    lastSync: null,
  },
  {
    id: "connector-005",
    name: "EPO Patents (European)",
    category: "Patents",
    description: "European Patent Office database",
    enabled: false,
    recommended: false,
    requiresAuth: false,
    syncFrequency: "weekly",
    lastSync: null,
  },
  {
    id: "connector-006",
    name: "IEEE Xplore",
    category: "Research",
    description: "Engineering and technology research papers",
    enabled: false,
    recommended: false,
    requiresAuth: true,
    syncFrequency: "weekly",
    lastSync: null,
  },
];

// =============================================================================
// WATCHLIST MOCK DATA
// =============================================================================

export const mockWatchlistSuggestions: WatchlistItem[] = [
  {
    id: "watch-001",
    name: "Solid-State Batteries",
    type: "technology",
    description: "Next-generation battery technology with solid electrolytes",
    addedAt: new Date(),
    lastActivity: new Date(),
    activityCount: 142,
  },
  {
    id: "watch-002",
    name: "Generative AI",
    type: "technology",
    description: "AI models that create text, images, code, and other content",
    addedAt: new Date(),
    lastActivity: new Date(),
    activityCount: 856,
  },
  {
    id: "watch-003",
    name: "OpenAI",
    type: "organization",
    description: "AI research and deployment company",
    addedAt: new Date(),
    lastActivity: new Date(),
    activityCount: 234,
  },
  {
    id: "watch-004",
    name: "Quantum Error Correction",
    type: "technology",
    description: "Techniques to protect quantum information from errors",
    addedAt: new Date(),
    lastActivity: new Date(),
    activityCount: 67,
  },
  {
    id: "watch-005",
    name: "CRISPR Therapeutics",
    type: "organization",
    description: "Gene editing therapy company",
    addedAt: new Date(),
    lastActivity: new Date(),
    activityCount: 189,
  },
  {
    id: "watch-006",
    name: "Carbon Capture",
    type: "keyword",
    description: "Technologies for capturing and storing CO2 emissions",
    addedAt: new Date(),
    lastActivity: new Date(),
    activityCount: 312,
  },
];

// =============================================================================
// TEAM CONFIGURATION MOCK DATA
// =============================================================================

export const mockTeamConfigurations: TeamConfiguration[] = [
  {
    id: "team-001",
    name: "Solo Professional",
    size: "1 user",
    description: "Individual researcher or analyst",
    features: ["Full search access", "Personal watchlists", "Basic reports"],
    recommended: false,
  },
  {
    id: "team-002",
    name: "Small Team",
    size: "2-10 users",
    description: "Research team or department",
    features: [
      "Shared watchlists",
      "Collaborative reports",
      "Team dashboards",
      "Role-based access",
    ],
    recommended: true,
  },
  {
    id: "team-003",
    name: "Enterprise",
    size: "11-50 users",
    description: "Large organization or multiple departments",
    features: [
      "Advanced permissions",
      "Custom workflows",
      "API access",
      "Priority support",
    ],
    recommended: false,
  },
  {
    id: "team-004",
    name: "Enterprise Plus",
    size: "50+ users",
    description: "Global organization with multiple teams",
    features: [
      "Unlimited users",
      "White-label options",
      "Dedicated support",
      "Custom integrations",
    ],
    recommended: false,
  },
];

// =============================================================================
// GUIDED TOUR MOCK DATA
// =============================================================================

export const mockTourSteps: TourStep[] = [
  {
    id: "tour-001",
    title: "Welcome to IntelForge",
    content:
      "Let's take a quick tour of the platform. We'll show you the key features and how to get started.",
    target: "header",
    order: 1,
  },
  {
    id: "tour-002",
    title: "Search Technologies",
    content:
      "Use the intelligent search to find patents, research papers, funding data, and more across multiple sources.",
    target: "search-bar",
    order: 2,
  },
  {
    id: "tour-003",
    title: "Your Dashboard",
    content:
      "Monitor key metrics, trending technologies, and recent activity from your watchlist all in one place.",
    target: "dashboard",
    order: 3,
  },
  {
    id: "tour-004",
    title: "Technology Explorer",
    content:
      "Browse and analyze technologies by domain, TRL level, funding stage, and other attributes.",
    target: "explorer",
    order: 4,
  },
  {
    id: "tour-005",
    title: "Watchlists & Alerts",
    content:
      "Create custom watchlists and get notified when there's new activity in technologies you care about.",
    target: "watchlist",
    order: 5,
  },
  {
    id: "tour-006",
    title: "Generate Reports",
    content:
      "Create comprehensive intelligence reports with charts, insights, and citations ready to share with stakeholders.",
    target: "reports",
    order: 6,
  },
  {
    id: "tour-007",
    title: "You're All Set!",
    content:
      "That's the basics! Explore the platform and don't hesitate to check our documentation if you need help.",
    target: "help",
    order: 7,
  },
];

// =============================================================================
// SAMPLE SEARCHES MOCK DATA
// =============================================================================

export const mockSampleSearches = [
  {
    id: "sample-001",
    category: "Artificial Intelligence",
    query: "Generative Adversarial Networks",
    resultCount: "1,240",
    description: "Recent advancements in GAN architecture for image synthesis and data augmentation.",
    tags: ["AI", "Computer Vision", "Deep Learning"],
  },
  {
    id: "sample-002",
    category: "Clean Energy",
    query: "Solid State Batteries",
    resultCount: "856",
    description: "Patents and research papers regarding electrolyte stability and manufacturing.",
    tags: ["Energy", "Batteries", "Materials"],
  },
  {
    id: "sample-003",
    category: "Biotechnology",
    query: "CRISPR-Cas9 Delivery",
    resultCount: "3,402",
    description: "Novel viral and non-viral vectors for gene editing applications.",
    tags: ["Genomics", "CRISPR", "Pharma"],
  },
  {
    id: "sample-004",
    category: "Quantum Computing",
    query: "Error Correction Codes",
    resultCount: "420",
    description: "Topological codes and surface codes for fault-tolerant quantum computing.",
    tags: ["Quantum", "Physics", "Algorithms"],
  },
];

// =============================================================================
// RECOMMENDED ACTIONS MOCK DATA
// =============================================================================

export const mockRecommendedActions = [
  {
    id: "action-001",
    title: "Complete Your Profile",
    description: "Add your organization details and preferences",
    progress: 60,
    icon: "M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z",
    action: "/profile",
  },
  {
    id: "action-002",
    title: "Enable Data Sources",
    description: "3 recommended connectors pending setup",
    progress: 40,
    icon: "M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z",
    action: "/onboarding/connectors",
  },
  {
    id: "action-003",
    title: "Build Your Watchlist",
    description: "Add 5+ items to track important technologies",
    progress: 20,
    icon: "M15 12a3 3 0 11-6 0 3 3 0 016 0z M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z",
    action: "/onboarding/watchlist",
  },
];