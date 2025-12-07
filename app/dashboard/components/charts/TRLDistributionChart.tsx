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

  // Convert monthly data into percentage-style chunks
  const pieData = data.slice(-5).map((item) => ({
    name: item.month,
    value: item.amount
  }))

  return (
    <Card className="col-span-2">
      <CardHeader>
        <CardTitle className="text-purple-700">
          Funding Distribution
        </CardTitle>
        <CardDescription className="text-purple-500">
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
              innerRadius={70}     // ✅ donut shape
              outerRadius={100}
              paddingAngle={4}     // ✅ space between slices
            >
              {pieData.map((_, index) => (
                <Cell
                  key={index}
                  fill={COLORS[index % COLORS.length]}
                />
              ))}
            </Pie>

            <Tooltip
              formatter={(value: number) =>
                `$${(value / 1_000_000).toFixed(1)}M`
              }
              contentStyle={{
                borderRadius: "10px",
                border: "1px solid #ddd",
                fontSize: "12px"
              }}
            />
          </PieChart>
        </ResponsiveContainer>

        <div className="mt-3 text-center text-xs text-purple-500">
          Last {pieData.length} months funding overview
        </div>
      </CardContent>
    </Card>
  )
}