// components/dashboard/charts/FundingChart.tsx
"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from "recharts"
import { mockFundingData } from "@/lib/mock-data"

interface FundingData {
  month: string
  amount: number
}

interface FundingChartProps {
  timeRange: string
}

export default function FundingChart({ timeRange }: FundingChartProps) {
  const [data, setData] = useState<FundingData[]>(mockFundingData)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    async function fetchFundingData() {
      setLoading(true)
      try {
        const response = await fetch(`/api/dashboard/analytics/funding?timeRange=${timeRange}`)
        if (response.ok) {
          const result = await response.json()
          setData(result.data?.length ? result.data : mockFundingData)
        } else {
          setData(mockFundingData)
        }
      } catch {
        setData(mockFundingData)
      } finally {
        setLoading(false)
      }
    }

    fetchFundingData()
  }, [timeRange])

  const filterByTimeRange = (data: FundingData[], range: string): FundingData[] => {
    const months = range === "7d" ? 3 : range === "30d" ? 6 : 12
    return data.slice(-months)
  }

  const filteredData = filterByTimeRange(data, timeRange)

  return (
    <Card className="col-span-2">
      <CardHeader>
        <CardTitle>Funding & Investment Trends</CardTitle>
        <CardDescription>
          Venture capital and R&D investments (in millions)
        </CardDescription>
      </CardHeader>

      <CardContent>
        <ResponsiveContainer width="100%" height={280}>
          <LineChart data={filteredData}>
            <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />

            <XAxis
              dataKey="month"
              className="text-xs"
              stroke="hsl(var(--foreground))"
              tick={{ fill: "hsl(var(--foreground))" }}
            />

            <YAxis
              className="text-xs"
              width={60}
              stroke="hsl(var(--foreground))"
              tick={{ fill: "hsl(var(--foreground))" }}
              tickFormatter={(value) =>
                `$${(value / 1_000_000).toFixed(0)}M`
              }
            />

            <Tooltip
              formatter={(value: number) => [
                `$${(value / 1_000_000).toFixed(1)}M`,
                "Investment"
              ]}
              contentStyle={{
                backgroundColor: "hsl(var(--popover))",
                border: "1px solid hsl(var(--border))",
                borderRadius: "8px"
              }}
            />

            {/* ✅ Single green line */}
            <Line
              type="monotone"
              dataKey="amount"
              stroke="#22c55e"   // green line
              strokeWidth={2.5}
              dot={{
                r: 4,
                fill: "#22c55e",
                strokeWidth: 0
              }}
              activeDot={{ r: 6 }}
              opacity={loading ? 0.6 : 1}
            />
          </LineChart>
        </ResponsiveContainer>

        <div className="mt-2 text-xs text-muted-foreground text-center">
          Showing {filteredData.length} months of data
        </div>
      </CardContent>
    </Card>
  )
}