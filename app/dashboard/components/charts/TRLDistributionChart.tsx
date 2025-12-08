// components/dashboard/charts/FundingChart.tsx
"use client"

import { useState } from "react"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from "@/components/ui/card"
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer
} from "recharts"
import { mockFundingData } from "@/lib/mock-data"

const COLORS = ["#7c3aed", "#22c55e", "#a855f7", "#4ade80", "#c084fc"]

export default function FundingChart() {
  const [data] = useState(mockFundingData)

  const pieData = data.slice(-5).map((item) => ({
    name: item.month,
    value: item.amount
  }))

  return (
    <Card className="col-span-2">
      <CardHeader>
        <CardTitle className="text-white">
          Funding Distribution
        </CardTitle>
        <CardDescription className="text-white/80">
          Investment split by months
        </CardDescription>
      </CardHeader>

      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={pieData}
              dataKey="value"
              nameKey="name"
              innerRadius={70}
              outerRadius={100}
              paddingAngle={4}
            >
              {pieData.map((_, index) => (
                <Cell
                  key={index}
                  fill={COLORS[index % COLORS.length]}
                />
              ))}
            </Pie>

            {/* White tooltip with dark background for contrast */}
            <Tooltip
              formatter={(value: number) =>
                `$${(value / 1_000_000).toFixed(1)}M`
              }
              contentStyle={{
                backgroundColor: "rgba(30, 30, 40, 0.95)",
                border: "none",
                borderRadius: "10px",
                color: "white",
                fontSize: "13px",
              }}
              labelStyle={{ color: "white" }}
            />
          </PieChart>
        </ResponsiveContainer>

        <div className="mt-3 text-center text-xs text-white">
          Last {pieData.length} months funding overview
        </div>
      </CardContent>
    </Card>
  )
}