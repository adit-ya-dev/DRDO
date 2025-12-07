"use client"

import { useState, useEffect, useMemo } from "react"
import { ArrowLeft, Filter } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select"

interface Activity {
  id: string;
  description: string;
  type: string;
  tech: string;
  timestamp: string;
}

const mockActivities: Activity[] = [
  {
    id: "1",
    description: "IBM files 47 new quantum error correction patents",
    type: "Patent",
    tech: "Quantum Computing",
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString()
  },
  {
    id: "2",
    description: "Anthropic raises $4B at $18.4B valuation",
    type: "Funding",
    tech: "AI/ML",
    timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString()
  },
  {
    id: "3",
    description: "Nature: Room-temp superconductor verified under pressure",
    type: "Publication",
    tech: "Superconductors",
    timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString()
  },
  {
    id: "4",
    description: "First 1,000+ qubit fault-tolerant quantum computer announced",
    type: "Breakthrough",
    tech: "Quantum Computing",
    timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString()
  }
]

export default function ActivityPage() {
  const [activities, setActivities] = useState<Activity[]>(mockActivities)
  const [loading, setLoading] = useState(false)
  const [filter, setFilter] = useState("all")
  const [searchQuery, setSearchQuery] = useState("")

  useEffect(() => {
    async function fetchActivities() {
      setLoading(true)
      try {
        const response = await fetch("/api/dashboard/activity?limit=50")

        if (response.ok) {
          const result = await response.json()
          const dbData = result?.data ?? []

          const merged = [...dbData, ...mockActivities]
          const unique = Array.from(new Map(merged.map(m => [m.id, m])).values())

          setActivities(unique)
        } else {
          setActivities(mockActivities)
        }
      } catch {
        setActivities(mockActivities)
      } finally {
        setLoading(false)
      }
    }

    fetchActivities()
  }, [])

  const formatTime = (timestamp: string): string => {
    const date = new Date(timestamp)
    const diff = Date.now() - date.getTime()
    const m = Math.floor(diff / 60000)
    const h = Math.floor(m / 60)
    const d = Math.floor(h / 24)

    if (m < 1) return "Just now"
    if (m < 60) return `${m}m ago`
    if (h < 24) return `${h}h ago`
    if (d < 7) return `${d}d ago`
    return date.toLocaleDateString()
  }

  const getBadgeVariant = (type: string) => {
    const variants = {
      Patent: "default",
      Funding: "secondary",
      Publication: "outline",
      Breakthrough: "destructive"
    } as const
    return variants[type] ?? "outline"
  }

  // PERFORMANCE BOOST: useMemo for filtering
  const filteredActivities = useMemo(() => {
    return activities.filter((activity) => {
      const matchesType = filter === "all" || activity.type === filter
      const matchesSearch =
        activity.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        activity.tech.toLowerCase().includes(searchQuery.toLowerCase())

      return matchesType && matchesSearch
    })
  }, [activities, filter, searchQuery])

  return (
    <div className="min-h-screen bg-background px-4 py-6 sm:px-6 lg:px-10">
      <div className="max-w-5xl mx-auto space-y-8">

        {/* HEADER */}
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => window.history.back()}
              className="shrink-0"
            >
              <ArrowLeft className="h-5 w-5" />
            </Button>

            <div>
              <h1 className="text-3xl font-bold tracking-tight">Recent Activity</h1>
              <p className="text-muted-foreground">Full timeline of technology events</p>
            </div>
          </div>
        </div>

        {/* FILTER CARD */}
        <Card className="shadow-sm">
          <CardContent className="pt-6 space-y-4">
            <div className="flex flex-col md:flex-row items-center gap-4">

              {/* SEARCH */}
              <Input
                placeholder="Search by description or technology..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1 w-full"
              />

              {/* FILTER */}
              <Select value={filter} onValueChange={setFilter}>
                <SelectTrigger className="w-full md:w-[200px]">
                  <Filter className="h-4 w-4 mr-2" />
                  <SelectValue placeholder="Filter by type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="Patent">Patents</SelectItem>
                  <SelectItem value="Funding">Funding</SelectItem>
                  <SelectItem value="Publication">Publications</SelectItem>
                  <SelectItem value="Breakthrough">Breakthroughs</SelectItem>
                </SelectContent>
              </Select>

            </div>
          </CardContent>
        </Card>

        {/* ACTIVITY LIST */}
        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle>
              Activities ({filteredActivities.length})
            </CardTitle>
            <CardDescription>
              {filter === "all"
                ? "Showing all recorded technology events"
                : `Filtered by ${filter}`}
            </CardDescription>
          </CardHeader>

          <CardContent>
            {loading ? (
              <div className="space-y-4 animate-pulse">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="h-16 rounded-md bg-muted" />
                ))}
              </div>
            ) : filteredActivities.length === 0 ? (
              <div className="py-12 text-center">
                <p className="text-muted-foreground text-lg">No activities found</p>
                <Button variant="outline" className="mt-4" onClick={() => {
                  setSearchQuery("")
                  setFilter("all")
                }}>
                  Clear Filters
                </Button>
              </div>
            ) : (
              <div className="space-y-4">

                {filteredActivities.map((activity, index) => (
                  <div
                    key={activity.id}
                    className="flex gap-4 p-4 bg-card/50 rounded-lg hover:bg-accent/40 transition"
                  >
                    {/* TIMELINE DOT */}
                    <div className="flex flex-col items-center">
                      <span className="w-3 h-3 rounded-full bg-primary" />
                      {index < filteredActivities.length - 1 && (
                        <div className="flex-1 w-0.5 bg-border" />
                      )}
                    </div>

                    {/* CONTENT */}
                    <div className="flex-1 space-y-1 min-w-0">
                      <p className="font-semibold text-sm lg:text-base line-clamp-2">
                        {activity.description}
                      </p>

                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        <Badge variant={getBadgeVariant(activity.type)}>
                          {activity.type}
                        </Badge>

                        <span className="text-muted-foreground">{activity.tech}</span>
                        <span className="text-muted-foreground text-xs">• {formatTime(activity.timestamp)}</span>
                      </div>
                    </div>
                  </div>
                ))}

              </div>
            )}
          </CardContent>
        </Card>

        {/* FOOTER COUNT */}
        <p className="text-center text-sm text-muted-foreground">
          Showing {filteredActivities.length} of {activities.length} total records
        </p>

      </div>
    </div>
  )
}
