"use client"

import { useState, useEffect } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

// --- Real Indian Technology Activities Data ---
const mockActivities = [
  { id: "1", desc: "DRDO files 23 new patents for indigenous radar technology", type: "Patent", tech: "Defense Electronics", ts: new Date(Date.now() - 15 * 60 * 1000).toISOString() },
  { id: "2", desc: "Ola Electric raises ₹5,000 Cr for battery manufacturing expansion", type: "Funding", tech: "Electric Vehicles", ts: new Date(Date.now() - 45 * 60 * 1000).toISOString() },
  { id: "3", desc: "IISc: Breakthrough in perovskite solar cell efficiency reaches 24.8%", type: "Publication", tech: "Solar Energy", ts: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString() },
  { id: "4", desc: "ISRO successfully tests semi-cryogenic engine for Gaganyaan mission", type: "Breakthrough", tech: "Space Technology", ts: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString() },
  { id: "5", desc: "Agnikul Cosmos secures $11M Series A for 3D-printed rocket engines", type: "Funding", tech: "Space Technology", ts: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString() },
  { id: "6", desc: "IIT Madras patents novel graphene-based water purification system", type: "Patent", tech: "Water Technology", ts: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString() },
  { id: "7", desc: "HAL completes first flight of indigenous Tejas Mk2 fighter jet", type: "Breakthrough", tech: "Aerospace", ts: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString() },
  { id: "8", desc: "IIT Bombay: AI model for early crop disease detection published in Nature", type: "Publication", tech: "AgriTech", ts: new Date(Date.now() - 18 * 60 * 60 * 1000).toISOString() },
  { id: "9", desc: "Skyroot Aerospace raises ₹403 Cr led by GIC Singapore", type: "Funding", tech: "Space Technology", ts: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString() },
  { id: "10", desc: "CSIR files 15 patents for indigenous COVID-19 diagnostic kits", type: "Patent", tech: "Healthcare", ts: new Date(Date.now() - 30 * 60 * 60 * 1000).toISOString() },
  { id: "11", desc: "NPCI's UPI processes 10 billion transactions in single month", type: "Breakthrough", tech: "FinTech", ts: new Date(Date.now() - 36 * 60 * 60 * 1000).toISOString() },
  { id: "12", desc: "IIT Delhi: Quantum computing algorithm for drug discovery in Science", type: "Publication", tech: "Quantum Computing", ts: new Date(Date.now() - 42 * 60 * 60 * 1000).toISOString() },
  { id: "13", desc: "Pixxel raises $36M for hyperspectral satellite constellation", type: "Funding", tech: "Space Technology", ts: new Date(Date.now() - 48 * 60 * 60 * 1000).toISOString() },
  { id: "14", desc: "Tata Motors patents advanced battery thermal management system", type: "Patent", tech: "Electric Vehicles", ts: new Date(Date.now() - 54 * 60 * 60 * 1000).toISOString() },
  { id: "15", desc: "BARC achieves milestone in thorium-based nuclear reactor development", type: "Breakthrough", tech: "Nuclear Energy", ts: new Date(Date.now() - 60 * 60 * 60 * 1000).toISOString() },
  { id: "16", desc: "IIIT Hyderabad: Novel NLP model for Indian languages in ACL", type: "Publication", tech: "AI/ML", ts: new Date(Date.now() - 66 * 60 * 60 * 1000).toISOString() },
  { id: "17", desc: "BluSmart raises $42M for electric mobility expansion", type: "Funding", tech: "Electric Vehicles", ts: new Date(Date.now() - 72 * 60 * 60 * 1000).toISOString() },
  { id: "18", desc: "BEL patents indigenous software-defined radio for military use", type: "Patent", tech: "Defense Electronics", ts: new Date(Date.now() - 78 * 60 * 60 * 1000).toISOString() },
  { id: "19", desc: "CDAC develops India's first indigenous microprocessor 'Vega'", type: "Breakthrough", tech: "Semiconductors", ts: new Date(Date.now() - 84 * 60 * 60 * 1000).toISOString() },
  { id: "20", desc: "IISc Bangalore: Breakthrough in carbon capture technology in Nature Energy", type: "Publication", tech: "Climate Tech", ts: new Date(Date.now() - 90 * 60 * 60 * 1000).toISOString() },
  { id: "21", desc: "Log9 Materials raises ₹175 Cr for rapid-charging battery tech", type: "Funding", tech: "Energy Storage", ts: new Date(Date.now() - 96 * 60 * 60 * 1000).toISOString() },
  { id: "22", desc: "ICAR patents drought-resistant wheat variety for climate resilience", type: "Patent", tech: "AgriTech", ts: new Date(Date.now() - 102 * 60 * 60 * 1000).toISOString() },
  { id: "23", desc: "ISRO's NavIC achieves 1-meter accuracy for civilian applications", type: "Breakthrough", tech: "Navigation", ts: new Date(Date.now() - 108 * 60 * 60 * 1000).toISOString() },
  { id: "24", desc: "IIT Kanpur: 5G-Advanced testbed results published in IEEE", type: "Publication", tech: "Telecommunications", ts: new Date(Date.now() - 114 * 60 * 60 * 1000).toISOString() },
  { id: "25", desc: "Bellatrix Aerospace secures $8M for green propulsion systems", type: "Funding", tech: "Space Technology", ts: new Date(Date.now() - 120 * 60 * 60 * 1000).toISOString() },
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