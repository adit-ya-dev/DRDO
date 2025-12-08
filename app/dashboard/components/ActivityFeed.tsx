"use client"

import { useState, useEffect } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

// --- Data ---
const mockActivities = [
  { id: "1", desc: "IBM files 47 new quantum error correction patents", type: "Patent", tech: "Quantum Computing", ts: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString() },
  { id: "5", desc: "Google achieves quantum supremacy with 100,000-qubit processor", type: "Breakthrough", tech: "Quantum Computing", ts: new Date(Date.now() - 48 * 60 * 60 * 1000).toISOString() },
  { id: "2", desc: "Anthropic raises $4B at $18.4B valuation", type: "Funding", tech: "AI/ML", ts: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString() },
  { id: "3", desc: "Nature: Room-temp superconductor verified under pressure", type: "Publication", tech: "Superconductors", ts: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString() },
]

const sortedActivities = [...mockActivities].sort(
  (a, b) => new Date(b.ts).getTime() - new Date(a.ts).getTime()
)

const formatTime = (ts: string) => {
  const diff = Date.now() - new Date(ts).getTime()
  const h = Math.floor(diff / (60 * 60 * 1000))
  if (h < 24) return `${Math.floor(diff / 60000)}m ago`
  return new Date(ts).toLocaleDateString()
}

export default function ActivityPage() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const total = sortedActivities.length
  const activity = sortedActivities[currentIndex]

  useEffect(() => {
    const interval = setInterval(
      () => setCurrentIndex(i => (i + 1) % total),
      8000
    )
    return () => clearInterval(interval)
  }, [total])

  const goNext = () => setCurrentIndex(i => (i + 1) % total)
  const goPrev = () => setCurrentIndex(i => (i - 1 + total) % total)

  const getBadgeVariant = (type: string) => {
    switch (type) {
      case "Patent": return "secondary"
      case "Funding": return "default"
      case "Publication": return "outline"
      case "Breakthrough": return "destructive"
      default: return "outline"
    }
  }

  return (
    <div
      className="
        flex flex-col items-center p-2
        bg-white text-zinc-900
        dark:bg-black dark:text-white
        transition-colors
        translate-x-0 sm:translate-x-[50px]
      "
    >

      {/* Header */}
      <div
        className="
          w-full max-w-sm sm:max-w-md pb-2 px-2
          border-b border-zinc-200
          dark:border-zinc-800
        "
      >
        <h1 className="text-lg font-semibold">
          Activity Stream
        </h1>
      </div>

      {/* Activity Frame */}
      <div className="relative py-3 w-full max-w-sm sm:max-w-md h-[400px] flex items-center justify-center">

        {/* Prev */}
        <Button
          onClick={goPrev}
          variant="ghost"
          size="icon"
          className="
            absolute left-1 top-1/2 -translate-y-1/2 z-10 h-7 w-7
            text-zinc-600 hover:text-zinc-900
            dark:text-white/70 dark:hover:text-white
          "
        >
          <ChevronLeft className="h-4 w-4" />
        </Button>

        {/* Next */}
        <Button
          onClick={goNext}
          variant="ghost"
          size="icon"
          className="
            absolute right-1 top-1/2 -translate-y-1/2 z-10 h-7 w-7
            text-zinc-600 hover:text-zinc-900
            dark:text-white/70 dark:hover:text-white
          "
        >
          <ChevronRight className="h-4 w-4" />
        </Button>

        {/* Card */}
        <Card
          className="
            h-[350px] w-full mx-6 rounded-lg shadow-md
            bg-white border border-zinc-200
            dark:bg-zinc-900 dark:border-zinc-700/80
          "
        >
          <CardContent className="h-full flex flex-col justify-center items-center text-center p-6">

            <Badge
              variant={getBadgeVariant(activity.type)}
              className="mb-4 text-xs px-3 py-1"
            >
              {activity.type}
            </Badge>

            <h2 className="text-xl md:text-2xl font-bold leading-snug max-w-sm">
              {activity.desc}
            </h2>

            <div className="mt-4 flex gap-3 text-zinc-500 dark:text-zinc-400">

              <span className="px-3 py-0.5 rounded-full text-xs bg-zinc-100 dark:bg-zinc-800">
                {activity.tech}
              </span>

              <span className="text-xs">
                {formatTime(activity.ts)}
              </span>

            </div>

          </CardContent>
        </Card>
      </div>

      {/* Pagination */}
      <div className="flex justify-center gap-1 pt-1 w-full max-w-sm sm:max-w-md">
        {sortedActivities.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrentIndex(i)}
            className={`transition-all duration-300 h-0.5 rounded-full ${i === currentIndex
                ? "w-6 bg-purple-500"
                : "w-1 bg-zinc-300 dark:bg-zinc-700"
              }`}
          />
        ))}
      </div>
    </div>
  )
}