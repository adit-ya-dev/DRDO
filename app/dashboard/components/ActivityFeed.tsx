// app/dashboard/components/ActivityFeed.tsx
"use client"

import { useState, useEffect, useMemo } from "react"
import { ArrowLeft, Filter } from "lucide-react"

import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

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

// Time formatting utility
const formatTime = (timestamp: string): string => {
  const date = new Date(timestamp)
  if (isNaN(date.getTime())) return "Invalid Time" 
  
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

export default function ActivityPage() {
  const [activities, setActivities] = useState<Activity[]>(mockActivities)
  const [loading, setLoading] = useState(false)
  const [filter, setFilter] = useState("all")
  const [searchQuery, setSearchQuery] = useState("")
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    setIsMounted(true)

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

  const filteredActivities = useMemo(() => {
    return activities.filter((activity) => {
      const matchesType = filter === "all" || activity.type === filter
      const matchesSearch =
        activity.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        activity.tech.toLowerCase().includes(searchQuery.toLowerCase())

      return matchesType && matchesSearch
    })
  }, [activities, filter, searchQuery])

  if (!isMounted) {
      return (
        <div className="container mx-auto px-6 py-10">
            <Card className="shadow-md rounded-xl">
                <CardContent className="pt-6 space-y-4">
                    <div className="h-40 rounded-md bg-muted animate-pulse" />
                </CardContent>
            </Card>
        </div>
      )
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-6 py-10 space-y-8">
        
        {/* HEADER */}
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon">
            <ArrowLeft />
          </Button>

          <div>
            <h1 className="text-3xl font-bold tracking-tight">Activity Feed</h1>
            <p className="text-muted-foreground">Latest technology movements, updates & signals</p>
          </div>
        </div>

        {/* FILTERS */}
        <Card className="rounded-xl shadow-sm">
          <CardContent className="p-6 flex flex-col md:flex-row md:justify-between md:items-center gap-6">
            
            <div className="flex items-center gap-3">
              <Filter className="text-muted-foreground" />
              <Select onValueChange={(v) => setFilter(v)} defaultValue="all">
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Filter by type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All</SelectItem>
                  <SelectItem value="Patent">Patent</SelectItem>
                  <SelectItem value="Funding">Funding</SelectItem>
                  <SelectItem value="Publication">Publication</SelectItem>
                  <SelectItem value="Breakthrough">Breakthrough</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-center gap-3 w-full md:w-auto">
              <input
                className="px-4 py-2 rounded-md border bg-card w-full md:w-64"
                placeholder="Search activities or topics..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <Button onClick={() => { setSearchQuery(""); setFilter("all") }}>
                Reset
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* ACTIVITY LIST */}
        <Card className="rounded-xl shadow-md">
          <CardHeader className="pb-4">
            <CardTitle className="text-xl font-semibold">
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
               <div className="py-16 text-center">
                 <p className="text-muted-foreground text-lg">No activities found</p>
                 <Button variant="outline" className="mt-4" onClick={() => {
                   setSearchQuery("")
                   setFilter("all")
                 }}>
                   Clear Filters
                 </Button>
               </div>
            ) : (
              <div className="space-y-6">
                {filteredActivities.map((activity, index) => (
                  <div
                    key={activity.id}
                    className="flex gap-5 p-5 bg-card/50 border rounded-lg hover:bg-accent/40 transition"
                  >
                    {/* TIMELINE DOT */}
                    <div className="flex flex-col items-center pt-1">
                      <span className="w-3 h-3 rounded-full bg-primary shadow" />
                      {index < filteredActivities.length - 1 && (
                        <div className="flex-1 w-0.5 bg-border mt-1" />
                      )}
                    </div>

                    {/* CONTENT */}
                    <div className="flex-1 space-y-2">
                      <p className="font-semibold text-base lg:text-lg leading-snug line-clamp-2">
                        {activity.description}
                      </p>

                      <div className="flex flex-wrap items-center gap-3 text-xs">
                        <Badge variant={getBadgeVariant(activity.type)}>
                          {activity.type}
                        </Badge>

                        <span className="text-muted-foreground">{activity.tech}</span>

                        <span className="text-muted-foreground">• {formatTime(activity.timestamp)}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* FOOTER COUNT */}
        <p className="text-center text-sm text-muted-foreground pb-10">
          Showing {filteredActivities.length} of {activities.length} total records
        </p>
      </div>
    </div>
  )
}
