"use client"

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"

// --- Data ---
const fundingData = [
  { label: "AI/ML", value: 4000, percentage: 40, color: "hsl(142.1 76.2% 36.3%)" },
  { label: "Quantum Computing", value: 3000, percentage: 30, color: "hsl(271 76.5% 59.9%)" },
  { label: "Superconductors", value: 2000, percentage: 20, color: "hsl(14 100% 64.7%)" },
  { label: "Other R&D", value: 1000, percentage: 10, color: "hsl(210 40% 96.1%)" },
]

// --- Pie Chart Component ---
function PieChart({ data }: { data: typeof fundingData }) {
  let gradient = ""
  let start = 0

  data.forEach((item, index) => {
    const end = start + item.percentage
    gradient += `${item.color} ${start}% ${end}%${
      index < data.length - 1 ? ", " : ""
    }`
    start = end
  })

  return (
    <div className="flex flex-col items-center w-full">
      {/* Pie */}
      <div
        className="w-52 h-52 rounded-full border border-border shadow-xl"
        style={{ backgroundImage: `conic-gradient(${gradient})` }}
      />

      {/* Legend */}
      <div className="mt-6 w-full px-4 grid grid-cols-2 gap-2 text-sm">
        {data.map((item) => (
          <div key={item.label} className="flex items-center space-x-2">
            <div
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: item.color }}
            />
            <span className="text-muted-foreground">
              {item.label}:{" "}
              <strong className="text-foreground">
                {item.percentage}%
              </strong>
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

// --- Main Widget ---
export default function FundingDistributionChartWidget() {
  return (
    <Card className="w-[300px] h-[480px] border border-border shadow-lg bg-card text-foreground flex flex-col">
      {/* Header */}
      <CardHeader className="p-4 pb-2">
        <CardTitle className="text-lg font-semibold">
          Funding Distribution
        </CardTitle>
        <CardDescription className="text-sm">
          Investment split by months
        </CardDescription>
      </CardHeader>

      {/* Chart */}
      <CardContent className="flex-1 flex flex-col items-center p-4 pt-2">
        <PieChart data={fundingData} />
      </CardContent>

      {/* Footer */}
      <div className="p-4 pt-0 text-center">
        <p className="text-xs text-muted-foreground">
          Last 5 months funding overview
        </p>
      </div>
    </Card>
  )
}